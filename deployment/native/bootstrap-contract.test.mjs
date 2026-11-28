import test from 'node:test';
import assert from 'node:assert/strict';
import { REHEARSAL_DB, REHEARSAL_URI, assertRehearsalTarget, assertVirginCollections,
    assertInitialCounts, hasSchemaIndex } from './bootstrap-contract.mjs';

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
