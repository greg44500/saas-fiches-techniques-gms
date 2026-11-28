/**
 * Local-only first-install rehearsal. No Atlas branch, no general URI option,
 * no drop/delete/reset/retry mechanism. Retain partial state for diagnosis.
 */
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseEnv } from 'node:util';
import { findModelFiles } from './model-inventory.mjs';
import { REHEARSAL_DB, REHEARSAL_URI, MARKER, FOUNDER_EMAIL, assertRehearsalTarget,
    assertVirginCollections, assertInitialCounts, hasSchemaIndex } from './bootstrap-contract.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const load = (path) => import(pathToFileURL(join(root, path)).href);
let stage = 'confirmation';

async function main() {
    // Build the environment before importing any app or Mongoose module.
    assertRehearsalTarget(REHEARSAL_URI, REHEARSAL_DB, process.argv.slice(2));
    const example = join(root, '.env.example');
    const template = parseEnv(await readFile(example, 'utf8'));
    Object.assign(process.env, template, {
        NODE_ENV: 'test', MONGODB_URI: REHEARSAL_URI,
        CLIENT_URL: 'http://127.0.0.1:5173',
        JWT_ACCESS_SECRET: randomBytes(48).toString('hex'),
        TRIAL_IDENTITY_SECRET: randomBytes(48).toString('hex'),
        SMTP_HOST: '127.0.0.1', SMTP_PORT: '1025', SMTP_SECURE: 'false',
        SMTP_USER: 'rehearsal', SMTP_PASSWORD: 'rehearsal',
        SMTP_FROM_EMAIL: 'no-reply@example.test', SMTP_FROM_NAME: 'Rehearsal',
        E2E_BYPASS_RATE_LIMITS: 'false', ALLOW_DEVELOPMENT_DATA_RESET: 'false',
        HTTP_BIND_HOST: '127.0.0.1', HTTP_TRUST_PROXY: 'none',
        PUBLIC_REGISTRATION_ENABLED: 'false',
        DOTENV_CONFIG_PATH: example, DOTENV_CONFIG_OVERRIDE: 'false',
    });
    const { default: mongoose } = await import('mongoose');
    mongoose.set('autoCreate', false);
    mongoose.set('autoIndex', false);
    try {
        stage = 'chargement des modèles et registres';
        await load('backend/config/db.js');
        await load('backend/config/applicationGlobalPermission.registry.js');
        await load('backend/config/applicationCapability.registry.js');
        for (const path of await findModelFiles(join(root, 'backend/modules'))) {
            await import(pathToFileURL(path).href);
        }
        if (mongoose.connection.readyState !== 0) throw new Error('Connexion anticipée');
        const { seedPlans } = await load('backend/seeds/seedPlans.js');
        const { seedPlatformRoles } = await load('backend/seeds/seedPlatformRoles.js');
        const { seedSuperAdmin } = await load('backend/seeds/seedSuperAdmin.js');
        const { seedM003ReferenceGovernance } = await load('backend/seeds/seedM003ReferenceGovernance.js');
        const { loadDefaultDataset, seedM002Reference, m002ReferenceDatasetSchema } =
            await load('backend/seeds/seedM002Reference.js');
        const { loadDefaultGlobalIndicativePriceDataset, seedM003GlobalIndicativePrices,
            m003GlobalIndicativePriceDatasetSchema } = await load('backend/seeds/seedM003GlobalIndicativePrices.js');
        const { SYSTEM_PLATFORM_ROLE_PRESETS } = await load('backend/modules/platformRole/platformRole.presets.js');
        const { hardenOperationalIndexes } = await load('backend/migrations/hardenOperationalIndexes.migration.js');
        const { migrateSubscriptionLifecycleIndexes } = await load('backend/migrations/addSubscriptionLifecycleIndexes.migration.js');
        const dataset = m002ReferenceDatasetSchema.parse(await loadDefaultDataset());
        const prices = m003GlobalIndicativePriceDatasetSchema.parse(await loadDefaultGlobalIndicativePriceDataset());
        if (!dataset.ready || dataset.version !== 'm002-reference-v9'
            || !prices.ready || prices.version !== 'm003-global-indicative-v3') throw new Error('Corpus non conforme');
        const models = mongoose.models;
        if (!models.User || !models.Workspace || !models.IndicativePrice) throw new Error('Modèles incomplets');

        stage = 'connexion et contrôle de la cible locale';
        await mongoose.connect(REHEARSAL_URI, { autoCreate: false, autoIndex: false, serverSelectionTimeoutMS: 5000 });
        const db = mongoose.connection.db;
        assertRehearsalTarget(REHEARSAL_URI, db.databaseName, process.argv.slice(2));
        const hello = await db.admin().command({ hello: 1 });
        if (hello.setName !== 'rs0' || !hello.isWritablePrimary) throw new Error('Replica set inattendu');
        const names = async () => (await db.listCollections({}, { nameOnly: true }).toArray()).map(({ name }) => name);
        assertVirginCollections(await names());
        stage = 'verrou de répétition';
        // A second concurrent process cannot create the same collection.
        await db.createCollection(MARKER);
        const afterLock = await names();
        if (afterLock.length !== 1 || afterLock[0] !== MARKER) throw new Error('Écriture concurrente');
        const marker = db.collection(MARKER);
        await marker.insertOne({ status: 'started', startedAt: new Date() });

        stage = 'collections et index de schéma';
        for (const model of Object.values(models)) {
            await model.createCollection();
            await model.createIndexes();
        }
        stage = 'index opérationnels additifs';
        await migrateSubscriptionLifecycleIndexes();
        await hardenOperationalIndexes();
        let schemaIndexes = 0;
        for (const model of Object.values(models)) {
            const actual = await model.collection.indexes();
            for (const [key, options] of model.schema.indexes()) {
                if (!hasSchemaIndex(actual, key, options)) throw new Error('Index manquant : ' + model.modelName);
                schemaIndexes++;
            }
        }

        stage = 'plans et rôles système';
        await seedPlans();
        await seedPlatformRoles();
        stage = 'fondateur fictif';
        // Random throwaway credential, never logged, never used on Atlas.
        const founder = await seedSuperAdmin({ firstName: 'Fondateur', lastName: 'Recette',
            email: FOUNDER_EMAIL, password: 'Z7!q-' + randomBytes(32).toString('base64url') });
        const actorId = founder.userId;
        stage = 'gouvernance globale M-003';
        await seedM003ReferenceGovernance({ userId: actorId });
        stage = 'référentiel V9';
        const reference = await seedM002Reference({ dataset, actorId });
        stage = 'prix indicatifs V3';
        const priceResult = await seedM003GlobalIndicativePrices({ dataset: prices, actorId });
        stage = 'vérification de l’état initial';
        const counts = {};
        for (const [name, model] of Object.entries(models)) counts[name] = await model.countDocuments();
        assertInitialCounts(counts, {
            User: 1, AuthIdentity: 1, PlatformTeamMember: 1, PlatformRole: SYSTEM_PLATFORM_ROLE_PRESETS.length,
            ApplicationGlobalRole: 1, ApplicationGlobalMember: 1, Plan: 1, Workspace: 0,
            ProductCategory: dataset.categories.length, CanonicalProduct: dataset.products.length,
            ProductVariety: reference.varietyCount, ProductCharacteristic: reference.characteristicCount,
            ProductVariant: reference.variantCount, ProductReferenceBootstrapRun: 1,
            IndicativePrice: prices.prices.length,
        });
        if (reference.skipped || priceResult.created !== prices.prices.length
            || priceResult.skippedExisting !== 0) throw new Error('Corpus incomplet');
        const user = await models.User.findOne({ emailCanonical: FOUNDER_EMAIL, platformRole: 'super_admin', status: 'active' });
        if (!user || !await models.AuthIdentity.exists({ user: user._id, provider: 'local' })) throw new Error('Fondateur absent');
        const platform = await models.PlatformRole.findOne({ key: 'super_admin', isSystem: true, status: 'active' });
        const global = await models.ApplicationGlobalRole.findOne({ key: 'business_reference_governor', isSystem: true, status: 'active' });
        if (!platform || !global
            || !await models.PlatformTeamMember.exists({ user: user._id, role: platform._id, isFounder: true, status: 'active' })
            || !await models.ApplicationGlobalMember.exists({ user: user._id, role: global._id, status: 'active' })) {
            throw new Error('Gouvernance absente');
        }
        if (await models.IndicativePrice.countDocuments({ workspace: null, dossier: null }) !== prices.prices.length) {
            throw new Error('Prix non exclusivement globaux');
        }
        const known = new Set([MARKER, ...Object.values(models).map((model) => model.collection.name)]);
        if ((await names()).some((name) => !known.has(name))) throw new Error('Collection inattendue');
        await marker.updateOne({ status: 'started' }, { $set: { status: 'complete', completedAt: new Date() } });
        console.log(JSON.stringify({
            result: 'bootstrap-local-ok', database: REHEARSAL_DB, models: Object.keys(models).length,
            schemaIndexes, users: counts.User, workspaces: counts.Workspace,
            products: counts.CanonicalProduct, variants: counts.ProductVariant, globalPrices: counts.IndicativePrice,
        }, null, 2));
    } finally {
        await mongoose.disconnect();
    }
}

const direct = process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;
if (direct) {
    try {
        await main();
    } catch {
        console.error('Répétition refusée ou interrompue : ' + stage + '. Aucun reset automatique.');
        process.exitCode = 1;
    }
}
