import test from 'node:test';
import assert from 'node:assert/strict';
import { REHEARSAL_DB, REHEARSAL_URI, assertRehearsalTarget, assertVirginCollections,
    assertInitialCounts, hasSchemaIndex, assertSupportedSchemaIndexDefinition,
    MARKER, QUALIFICATION_DB, QUALIFICATION_URI, QUALIFICATION_MARKER,
    resolveLocalBootstrapTarget, assertLocalBootstrapTarget } from './bootstrap-contract.mjs';

test('seule la cible locale exacte et une confirmation explicite sont admises', () => {
    const args = ['--confirm-local-bootstrap'];
    assert.doesNotThrow(() => assertRehearsalTarget(REHEARSAL_URI, REHEARSAL_DB, args));
    for (const uri of [REHEARSAL_URI.replace(REHEARSAL_DB, 'saas_fiches_techniques_gms_dev'),
        'mongodb+srv://user:password@cluster.mongodb.net/fichepilot_beta',
        REHEARSAL_URI.replace('127.0.0.1', '192.0.2.1')]) {
        assert.throws(() => assertRehearsalTarget(uri, REHEARSAL_DB, args));
    }
    assert.throws(() => assertRehearsalTarget(REHEARSAL_URI, REHEARSAL_DB, []));
    assert.throws(() => assertRehearsalTarget(REHEARSAL_URI, 'other', args));
});

test('une collection existante même vide interdit le bootstrap', () => {
    assert.doesNotThrow(() => assertVirginCollections([]));
    assert.throws(() => assertVirginCollections(['users']));
    assert.throws(() => assertVirginCollections(['__fichepilot_bootstrap_rehearsal']));
});

test('refuse les comptes supplémentaires, workspaces et modèles métier inattendus', () => {
    const expected = { User: 1, AuthIdentity: 1, Workspace: 0 };
    const valid = { ...expected, TechnicalSheet: 0, CanonicalProduct: 5 };
    assert.doesNotThrow(() => assertInitialCounts(valid, expected));
    for (const patch of [{ User: 2 }, { Workspace: 1 }, { TechnicalSheet: 1 }, { Unknown: 1 }]) {
        assert.throws(() => assertInitialCounts({ ...valid, ...patch }, expected));
    }
});

test('compare ordre des clés, unicité, nom, filtre partiel et TTL', () => {
    const key = { workspace: 1, kind: 1 };
    const options = { unique: true, name: 'unique', partialFilterExpression: { active: true } };
    const actual = { key, ...options };
    assert.equal(hasSchemaIndex([actual], key, options), true);
    for (const patch of [{ key: { kind: 1, workspace: 1 } }, { unique: false },
        { name: 'different' }, { partialFilterExpression: { active: false } }]) {
        assert.equal(hasSchemaIndex([{ ...actual, ...patch }], key, options), false);
    }
    assert.equal(hasSchemaIndex([{ key: { expiresAt: 1 }, expireAfterSeconds: 60 }],
        { expiresAt: 1 }, { expireAfterSeconds: 0 }), false);
});

test('accepte les métadonnées serveur, les valeurs booléennes par défaut et la collation simple', () => {
    const key = { workspace: 1, createdAt: -1 };
    const options = { name: 'scope', background: true };
    const actual = { key, name: 'scope', v: 2, ns: 'example.items',
        unique: false, sparse: false, hidden: false, prepareUnique: false, collation: { locale: 'simple' } };
    assert.doesNotThrow(() => assertSupportedSchemaIndexDefinition(key, options));
    assert.equal(hasSchemaIndex([actual], key, options), true);
    assert.equal(hasSchemaIndex([{ key, name: 'scope' }], key, { ...options, collation: { locale: 'simple' } }), true);
    assert.equal(hasSchemaIndex([{ key, name: 'scope', hidden: true }], key, { ...options, hidden: true }), true);
});

test('refuse les états transitoires, les contraintes inattendues et options non prises en charge', () => {
    const key = { workspace: 1, kind: 1 };
    const options = { name: 'scope' };
    const actual = { key, name: 'scope' };
    for (const patch of [
        { hidden: true }, { prepareUnique: true }, { unique: true }, { sparse: true },
        { unique: 'false' }, { expireAfterSeconds: 0 },
        { partialFilterExpression: { active: true } }, { collation: { locale: 'fr', strength: 2 } },
        { collation: { locale: 'simple', strength: 2 } }, { wildcardProjection: { field: 1 } },
        { weights: { kind: 1 } }, { storageEngine: {} }, { clustered: true },
    ]) {
        assert.equal(hasSchemaIndex([{ ...actual, ...patch }], key, options), false);
    }
    for (const patch of [
        { prepareUnique: true }, { collation: { locale: 'fr' } },
        { unknown: true }, { sparse: 'false' }, { expireAfterSeconds: -1 },
    ]) {
        assert.throws(() => assertSupportedSchemaIndexDefinition(key, { ...options, ...patch }));
        assert.equal(hasSchemaIndex([{ ...actual, ...patch }], key, { ...options, ...patch }), false);
    }
    assert.throws(() => assertSupportedSchemaIndexDefinition({ field: 'text' }, {}));
    assert.equal(hasSchemaIndex([{ key: { field: 'text' } }], { field: 'text' }, {}), false);
});

test('préserve les contraintes légitimes unique, sparse, TTL et filtres partiels', () => {
    for (const [key, options] of [
        [{ email: 1 }, { unique: true, sparse: true }],
        [{ expiresAt: 1 }, { expireAfterSeconds: 0 }],
        [{ workspace: 1, key: -1 }, { unique: true, partialFilterExpression: { status: { $in: ['active', 'suspended'] } } }],
    ]) {
        assert.doesNotThrow(() => assertSupportedSchemaIndexDefinition(key, options));
        assert.equal(hasSchemaIndex([{ key, ...options }], key, options), true);
        assert.equal(hasSchemaIndex([{ key }], key, options), false);
    }
});


test('qualification locale : seconde cible littérale, confirmation et marqueur distincts', () => {
    const legacy = ['--confirm-local-bootstrap'];
    const qualification = ['--confirm-local-qualification'];
    const original = { uri: REHEARSAL_URI, database: REHEARSAL_DB, markerName: MARKER };
    const candidate = { uri: QUALIFICATION_URI, database: QUALIFICATION_DB, markerName: QUALIFICATION_MARKER };
    assert.deepEqual(resolveLocalBootstrapTarget(legacy), original);
    assert.deepEqual(resolveLocalBootstrapTarget(qualification), candidate);
    const check = (target, args) => assertLocalBootstrapTarget(target.uri, target.database, target.markerName, args);
    assert.doesNotThrow(() => check(original, legacy));
    assert.doesNotThrow(() => check(candidate, qualification));
    assert.throws(() => check(original, qualification));
    assert.throws(() => check(candidate, legacy));
    for (const patch of [
        { uri: REHEARSAL_URI }, { database: REHEARSAL_DB }, { markerName: MARKER },
        { uri: QUALIFICATION_URI.replace('127.0.0.1', '192.0.2.1') },
        { uri: QUALIFICATION_URI.replace(QUALIFICATION_DB, 'saas_fiches_techniques_gms_dev') },
        { uri: QUALIFICATION_URI.replace(QUALIFICATION_DB, 'saas_fiches_techniques_gms_test') },
        { uri: 'mongodb+srv://example.mongodb.net/fichepilot_beta' },
        { uri: QUALIFICATION_URI + '&tls=false' },
    ]) assert.throws(() => check({ ...candidate, ...patch }, qualification));
    for (const args of [[], [...qualification, QUALIFICATION_URI], [...legacy, ...qualification]]) {
        assert.throws(() => resolveLocalBootstrapTarget(args));
    }
});
