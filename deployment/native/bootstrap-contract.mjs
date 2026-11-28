import { isDeepStrictEqual } from 'node:util';

export const REHEARSAL_DB = 'fichepilot_bootstrap_test';
export const REHEARSAL_URI = 'mongodb://127.0.0.1:27017/fichepilot_bootstrap_test?replicaSet=rs0&directConnection=true';
export const MARKER = '__fichepilot_bootstrap_rehearsal';
export const FOUNDER_EMAIL = 'founder@example.test';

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

export function hasSchemaIndex(indexes, key, options) {
    return indexes.some((actual) => isDeepStrictEqual(Object.entries(actual.key), Object.entries(key))
        && (!options.name || actual.name === options.name)
        && Boolean(actual.unique) === Boolean(options.unique)
        && Boolean(actual.sparse) === Boolean(options.sparse)
        && actual.expireAfterSeconds === options.expireAfterSeconds
        && isDeepStrictEqual(actual.partialFilterExpression, options.partialFilterExpression));
}
