import { isDeepStrictEqual } from 'node:util';

/**
 * Compare the effective definition of a plain operational B-tree index.
 * Server metadata and historical background creation are not constraints.
 * A differently named equivalent index is acceptable; incompatible named
 * indexes must not be silently dropped or accepted.
 */
export function matchesOperationalIndex(index, key, partialFilterExpression) {
    const allowed = new Set(['v', 'ns', 'name', 'key', 'background', 'partialFilterExpression',
        'unique', 'sparse', 'hidden', 'collation', 'prepareUnique']);
    return isDeepStrictEqual(Object.entries(index.key ?? {}), Object.entries(key))
        && isDeepStrictEqual(index.partialFilterExpression, partialFilterExpression)
        && !index.unique && !index.sparse && !index.hidden && !index.prepareUnique
        && (index.collation === undefined || index.collation.locale === 'simple')
        && Object.keys(index).every((name) => allowed.has(name));
}

export function operationalIndexExists(indexes, key, name, partialFilterExpression) {
    const named = indexes.find((index) => index.name === name);
    if (named && !matchesOperationalIndex(named, key, partialFilterExpression)) {
        throw new Error("L'index " + name + " existe avec une définition incompatible ; intervention manuelle requise.");
    }
    if (indexes.some((index) => matchesOperationalIndex(index, key, partialFilterExpression))) return true;
    // Do not automatically create a competing definition with the same keys.
    if (indexes.some((index) => isDeepStrictEqual(Object.entries(index.key ?? {}), Object.entries(key)))) {
        throw new Error("L'index " + name + " possède des clés déjà présentes avec des options incompatibles ; intervention manuelle requise.");
    }
    return false;
}
