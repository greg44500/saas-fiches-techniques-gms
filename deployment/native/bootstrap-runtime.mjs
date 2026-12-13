/** Shared first-install sequence. Only the dedicated entry points select a target. */
import { readFile } from 'node:fs/promises';
import { createHash, randomBytes } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseEnv } from 'node:util';
import { findModelFiles } from './model-inventory.mjs';
import { assertLocalBootstrapTarget, assertInitialCounts, hasSchemaIndex, assertSupportedSchemaIndexDefinition } from './bootstrap-contract.mjs';
import { ATLAS_DB, ATLAS_MARKER, assertAtlasBootstrapQualified, assertAtlasTarget, assertAtlasConnection, assertAtlasServerQualification } from './bootstrap-atlas-contract.mjs';
import { runLockedBootstrap } from './bootstrap-lock.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const load = (path) => import(pathToFileURL(join(root, path)).href);
// Git blob identities of the approved immutable V9/V3 corpora.
const corpora = [
    ['backend/seeds/data/m002-reference.v9.json', '1a3e866e73d733aeae5266f36bfe114407a22772'],
    ['backend/seeds/data/m003-global-indicative-prices.v3.json', 'b80b653020518feb41a176912d7c051c1cf877c5'],
];

async function verifyCorpora() {
    for (const [path, expected] of corpora) {
        const bytes = await readFile(join(root, path));
        const actual = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
        if (actual !== expected) throw new Error('Corpus non approuvé');
    }
}

export async function runBootstrap({ uri, database, markerName, founderCredentials, local, args, onStage }) {
    // Enforce the same immutable target boundaries even when called as a module.
    if (local === true) {
        assertLocalBootstrapTarget(uri, database, markerName, args);
    } else if (local === false) {
        assertAtlasBootstrapQualified();
        if (process.platform !== 'linux' || !process.getuid || process.getuid() === 0
            || database !== ATLAS_DB || markerName !== ATLAS_MARKER) throw new Error('Cible Atlas incohérente');
        assertAtlasTarget(uri, args);
    } else {
        throw new Error('Mode de bootstrap inconnu');
    }
    const setStage = (value) => onStage(value);
    setStage('configuration');
    const example = local ? join(root, '.env.example') : join(root, 'deployment/native/production.env.example');
    const template = parseEnv(await readFile(example, 'utf8'));
    Object.assign(process.env, template, {
        NODE_ENV: local ? 'test' : 'production', MONGODB_URI: uri,
        CLIENT_URL: local ? 'http://127.0.0.1:5173' : 'https://app.fichepilot.fr',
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
        setStage('models');
        await verifyCorpora();
        await load('backend/config/db.js');
        await load('backend/config/applicationGlobalPermission.registry.js');
        await load('backend/config/applicationCapability.registry.js');
        for (const path of await findModelFiles(join(root, 'backend/modules'))) {
            await import(pathToFileURL(path).href);
        }
        if (mongoose.connection.readyState !== 0) throw new Error('Connexion anticipée');
        const { seedPlans, INITIAL_PLAN_DEFINITIONS } = await load('backend/seeds/seedPlans.js');
        const { seedPlatformRoles } = await load('backend/seeds/seedPlatformRoles.js');
        const { seedSuperAdmin, superAdminSeedEnvSchema } = await load('backend/seeds/seedSuperAdmin.js');
        const { seedM003ReferenceGovernance, BUSINESS_REFERENCE_GOVERNOR_ROLE } = await load('backend/seeds/seedM003ReferenceGovernance.js');
        const { loadDefaultDataset, seedM002Reference, m002ReferenceDatasetSchema } =
            await load('backend/seeds/seedM002Reference.js');
        const { loadDefaultGlobalIndicativePriceDataset, seedM003GlobalIndicativePrices,
            m003GlobalIndicativePriceDatasetSchema } = await load('backend/seeds/seedM003GlobalIndicativePrices.js');
        const { SYSTEM_PLATFORM_ROLE_PRESETS } = await load('backend/modules/platformRole/platformRole.presets.js');
        const { hardenOperationalIndexes } = await load('backend/migrations/hardenOperationalIndexes.migration.js');
        const { migrateSubscriptionLifecycleIndexes } = await load('backend/migrations/addSubscriptionLifecycleIndexes.migration.js');
        const { canonicalizeEmail } = await load('backend/utils/canonicalizeEmail.js');
        const validated = superAdminSeedEnvSchema.parse({
            SUPER_ADMIN_EMAIL: founderCredentials.email, SUPER_ADMIN_PASSWORD: founderCredentials.password,
            SUPER_ADMIN_FIRST_NAME: founderCredentials.firstName, SUPER_ADMIN_LAST_NAME: founderCredentials.lastName,
        });
        const credentials = { email: validated.SUPER_ADMIN_EMAIL, password: validated.SUPER_ADMIN_PASSWORD,
            firstName: validated.SUPER_ADMIN_FIRST_NAME, lastName: validated.SUPER_ADMIN_LAST_NAME };
        const dataset = m002ReferenceDatasetSchema.parse(await loadDefaultDataset());
        const prices = m003GlobalIndicativePriceDatasetSchema.parse(await loadDefaultGlobalIndicativePriceDataset());
        if (!dataset.ready || dataset.version !== 'm002-reference-v9'
            || !prices.ready || prices.version !== 'm003-global-indicative-v3'
            || dataset.categories.length !== 16 || dataset.products.length !== 381 || prices.prices.length !== 362) throw new Error('Corpus non conforme');
        const models = mongoose.models;
        if (!models.User || !models.Workspace || !models.IndicativePrice) throw new Error('Modèles incomplets');

        // Refuse an unsupported schema before opening a connection or taking
        // the first-install lock. The actual definitions are checked again
        // after creation and the additive operational helpers.
        setStage('index-contract');
        for (const model of Object.values(models)) {
            if (!local && Buffer.byteLength(database + '.' + model.collection.name, 'utf8') > 95) {
                throw new Error('Namespace incompatible avec Atlas Free');
            }
            for (const [key, options] of model.schema.indexes()) {
                assertSupportedSchemaIndexDefinition(key, options);
            }
        }

        setStage('connect');
        await mongoose.connect(uri, { autoCreate: false, autoIndex: false, serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 8000, ...(local ? {} : { tls: true, w: 'majority' }) });
        const db = mongoose.connection.db;
        if (db.databaseName !== database) throw new Error('Base connectée inattendue');
        await db.admin().command({ ping: 1 });
        const hello = await db.admin().command({ hello: 1 });
        if (local) {
            assertLocalBootstrapTarget(uri, db.databaseName, markerName, args);
            if (hello.setName !== 'rs0' || !hello.isWritablePrimary) throw new Error('Replica set inattendu');
        } else {
            assertAtlasConnection(db.databaseName, hello);
            setStage('atlas-server-qualification');
            assertAtlasServerQualification(
                await db.command({ buildInfo: 1 }),
                await db.command({ connectionStatus: 1 }),
            );
        }
        setStage('transaction-read');
        const session = await mongoose.startSession();
        try {
            session.startTransaction({ readConcern: { level: 'snapshot' } });
            await db.collection('plans').findOne({}, { session, projection: { _id: 1 } });
        } finally {
            try { if (session.inTransaction()) await session.abortTransaction(); }
            finally { await session.endSession(); }
        }
        const names = async () => (await db.listCollections({}, { nameOnly: true }).toArray()).map(({ name }) => name);
        setStage('virgin-lock');
        return await runLockedBootstrap({ db, names, markerName, onStage: setStage, execute: async (advance) => {
            await advance('schema-indexes');
            for (const model of Object.values(models)) {
                await model.createCollection();
                await model.createIndexes();
            }
            await advance('operational-indexes');
            await migrateSubscriptionLifecycleIndexes();
            await hardenOperationalIndexes();
            let schemaIndexes = 0;
            for (const model of Object.values(models)) {
                const actual = await model.collection.indexes();
                for (const [key, options] of model.schema.indexes()) {
                    if (!hasSchemaIndex(actual, key, options)) throw new Error('Index manquant ou incompatible : ' + model.modelName);
                    schemaIndexes++;
                }
            }

            await advance('system-seeds');
            const plans = await seedPlans();
            if (plans.created.length !== 1 || plans.skipped.length !== 0) throw new Error('Plan initial non créé');
            await seedPlatformRoles();
            await advance('founder');
            const founder = await seedSuperAdmin(credentials);
            if (!founder.created || !founder.founderMembershipCreated) throw new Error('Fondateur non créé');
            const actorId = founder.userId;
            await advance('global-governance');
            await seedM003ReferenceGovernance({ userId: actorId });
            await advance('reference-v9');
            const reference = await seedM002Reference({ dataset, actorId });
            await advance('prices-v3');
            const priceResult = await seedM003GlobalIndicativePrices({ dataset: prices, actorId });
            await advance('invariants');
            const counts = {};
            for (const [name, model] of Object.entries(models)) counts[name] = await model.countDocuments();
            assertInitialCounts(counts, {
                User: 1, AuthIdentity: 1, PlatformTeamMember: 1, PlatformRole: SYSTEM_PLATFORM_ROLE_PRESETS.length,
                ApplicationGlobalRole: 1, ApplicationGlobalMember: 1, Plan: 1, Workspace: 0,
                ProductCategory: dataset.categories.length, CanonicalProduct: dataset.products.length,
                ProductVariety: 0, ProductCharacteristic: 10,
                ProductVariant: 488, ProductReferenceBootstrapRun: 1,
                IndicativePrice: prices.prices.length,
            });
            if (reference.skipped || priceResult.created !== prices.prices.length
                || priceResult.skippedExisting !== 0) throw new Error('Corpus incomplet');
            const user = await models.User.findOne({ emailCanonical: canonicalizeEmail(credentials.email), platformRole: 'super_admin', status: 'active' });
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
            const samePermissions = (actual, expected) =>
                isDeepStrictEqual([...actual].sort(), [...expected].sort());
            for (const preset of SYSTEM_PLATFORM_ROLE_PRESETS) {
                const role = await models.PlatformRole.findOne({ key: preset.key, status: 'active', isSystem: true });
                if (!role || !samePermissions(role.permissions, preset.permissions)) throw new Error('Permissions Platform incohérentes');
            }
            if (!samePermissions(global.permissions, BUSINESS_REFERENCE_GOVERNOR_ROLE.permissions)) {
                throw new Error('Permissions globales incohérentes');
            }
            const baseline = INITIAL_PLAN_DEFINITIONS[0];
            const plan = await models.Plan.findOne({ systemRole: baseline.systemRole });
            if (!plan || ['key', 'status', 'isPublic', 'trialEnabled', 'trialDurationDays', 'currency',
                'priceMonthlyExclTaxMinor', 'priceYearlyExclTaxMinor'].some((field) => plan[field] !== baseline[field])
                || !samePermissions(plan.features, baseline.features)
                || !isDeepStrictEqual(Object.fromEntries(plan.limits), { ...baseline.limits })) {
                throw new Error('Plan baseline incohérent');
            }
            const known = new Set([markerName, ...Object.values(models).map((model) => model.collection.name)]);
            if ((await names()).some((name) => !known.has(name))) throw new Error('Collection inattendue');
            return { database, models: Object.keys(models).length, schemaIndexes,
                users: counts.User, workspaces: counts.Workspace, products: counts.CanonicalProduct,
                variants: counts.ProductVariant, globalPrices: counts.IndicativePrice };
        } });
    } finally {
        await mongoose.disconnect();
    }
}
