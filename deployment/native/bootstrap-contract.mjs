import { isDeepStrictEqual } from 'node:util';

export const REHEARSAL_DB = 'fichepilot_bootstrap_test';
export const REHEARSAL_URI = 'mongodb://127.0.0.1:27017/fichepilot_bootstrap_test?replicaSet=rs0&directConnection=true';
export const MARKER = '__fichepilot_bootstrap_rehearsal';
export const FOUNDER_EMAIL = 'founder@example.test';
export const QUALIFICATION_DB = 'fichepilot_qualification_bootstrap_test';
export const QUALIFICATION_URI = 'mongodb://127.0.0.1:27017/fichepilot_qualification_bootstrap_test?replicaSet=rs0&directConnection=true';
export const QUALIFICATION_MARKER = '__fichepilot_bootstrap_qualification';

export function resolveLocalBootstrapTarget(args) {
    if (args.length === 1 && args[0] === '--confirm-local-bootstrap') {
        return { uri: REHEARSAL_URI, database: REHEARSAL_DB, markerName: MARKER };
    }
    if (args.length === 1 && args[0] === '--confirm-local-qualification') {
        return { uri: QUALIFICATION_URI, database: QUALIFICATION_DB, markerName: QUALIFICATION_MARKER };
    }
    throw new Error('Cible ou confirmation de répétition invalide');
}

export function assertLocalBootstrapTarget(uri, database, markerName, args) {
    const target = resolveLocalBootstrapTarget(args);
    if (uri !== target.uri || database !== target.database || markerName !== target.markerName) {
        throw new Error('Cible ou confirmation de répétition invalide');
    }
}

export const assertRehearsalTarget = (uri, name, args) => {
    if (uri !== REHEARSAL_URI || name !== REHEARSAL_DB
        || args.length !== 1 || args[0] !== '--confirm-local-bootstrap') {
        throw new Error('Cible ou confirmation de répétition invalide');
    }
};

export function assertVirginCollections(names) {
    if (names.length !== 0) throw new Error('Base non vierge : aucune écriture autorisée');
}

// Scope is deliberately deny-by-default: newly introduced models may not
// contain documents until explicitly reviewed as part of the initial state.
export const populatedModels = new Set([
    'User', 'AuthIdentity', 'PlatformRole', 'PlatformTeamMember',
    'ApplicationGlobalRole', 'ApplicationGlobalMember', 'Plan',
    'ProductCategory', 'CanonicalProduct', 'ProductVariety', 'ProductCharacteristic',
    'ProductVariant', 'ProductReferenceBootstrapRun', 'IndicativePrice',
    'SupplierCommerceLock', 'SupplierCatalogEvent', 'AuditLog',
]);

export function assertInitialCounts(counts, expected) {
    for (const [name, count] of Object.entries(counts)) {
        if (!populatedModels.has(name) && count !== 0) {
            throw new Error('Donnée inattendue dans le modèle ' + name);
        }
    }
    for (const [name, count] of Object.entries(expected)) {
        if (counts[name] !== count) throw new Error('Nombre initial incohérent : ' + name);
    }
}

// FichePilot currently declares only ascending/descending B-tree schema
// indexes. Unsupported options require an explicit new contract, not an
// optimistic equivalence or an automatic change to an existing index.
const schemaOptions = new Set(['name', 'background', 'unique', 'sparse', 'hidden',
    'prepareUnique', 'expireAfterSeconds', 'partialFilterExpression', 'collation']);
const actualOptions = new Set([...schemaOptions, 'key', 'v', 'ns']);
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const booleanOption = (value) => value === undefined || typeof value === 'boolean';
const simpleCollation = (value) => value === undefined || isDeepStrictEqual(value, { locale: 'simple' });
const btreeKey = (key) => object(key) && Object.keys(key).length > 0
    && Object.values(key).every((direction) => direction === 1 || direction === -1);

function supportedOptions(options, allowed) {
    return object(options) && Object.keys(options).every((name) => allowed.has(name))
        && (options.name === undefined || (typeof options.name === 'string' && options.name.length > 0))
        && ['background', 'unique', 'sparse', 'hidden', 'prepareUnique'].every((name) => booleanOption(options[name]))
        // prepareUnique is a transitional collMod state, not a fresh-install constraint.
        && options.prepareUnique !== true
        && (options.expireAfterSeconds === undefined
            || (Number.isInteger(options.expireAfterSeconds) && options.expireAfterSeconds >= 0
                && options.expireAfterSeconds <= 2147483647))
        && (options.partialFilterExpression === undefined || object(options.partialFilterExpression))
        && simpleCollation(options.collation);
}

export function assertSupportedSchemaIndexDefinition(key, options) {
    if (!btreeKey(key) || !supportedOptions(options, schemaOptions)) {
        throw new Error('Définition d’index de schéma non prise en charge par le bootstrap.');
    }
}

export function hasSchemaIndex(indexes, key, options) {
    if (!btreeKey(key) || !supportedOptions(options, schemaOptions)) return false;
    return indexes.some((actual) => supportedOptions(actual, actualOptions) && btreeKey(actual.key)
        && isDeepStrictEqual(Object.entries(actual.key), Object.entries(key))
        && (!options.name || actual.name === options.name)
        && Boolean(actual.unique) === Boolean(options.unique)
        && Boolean(actual.sparse) === Boolean(options.sparse)
        && Boolean(actual.hidden) === Boolean(options.hidden)
        && actual.expireAfterSeconds === options.expireAfterSeconds
        && isDeepStrictEqual(actual.partialFilterExpression, options.partialFilterExpression));
}
