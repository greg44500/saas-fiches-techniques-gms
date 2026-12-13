import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { assertAtlasTarget, assertAtlasConnection, assertAtlasServerQualification, assertAtlasBootstrapQualified, parseBootstrapInput, ATLAS_DB, ATLAS_MARKER, ATLAS_APPROVED_HOST, ATLAS_APPROVED_USER } from './bootstrap-atlas-contract.mjs';
import { runLockedBootstrap, LOCK_ID } from './bootstrap-lock.mjs';

const host = ATLAS_APPROVED_HOST;
// Synthetic URL components for parser-only tests; no Atlas credentials or network access.
const fixtureUrl = new URL('mongodb+srv://' + host + '/' + ATLAS_DB);
fixtureUrl.username = ATLAS_APPROVED_USER;
fixtureUrl.password = 'test-only-password';
fixtureUrl.searchParams.set('retryWrites', 'true');
fixtureUrl.searchParams.set('w', 'majority');
const uri = fixtureUrl.href;
const unauthenticatedUrl = new URL(uri);
unauthenticatedUrl.username = '';
unauthenticatedUrl.password = '';
const args = ['--confirm-atlas-bootstrap', host];

test('Atlas: cible confirmée indépendamment, URI authentifiée et options fermées', () => {
    assert.doesNotThrow(assertAtlasBootstrapQualified);
    assert.equal(host, 'gms-beta.a7vrhji.mongodb.net');
    assert.equal(ATLAS_APPROVED_USER, 'gms_beta_app');
    assert.equal(assertAtlasTarget(uri, args), ATLAS_DB);
    assert.throws(() => assertAtlasTarget(uri.replace(host, 'other.example.mongodb.net'),
        ['--confirm-atlas-bootstrap', 'other.example.mongodb.net']));
    assert.throws(() => assertAtlasTarget(uri.replace(ATLAS_APPROVED_USER, 'other-user'), args));
    for (const bad of [uri.replace(host, 'other.example.mongodb.net'), uri.replace(ATLAS_DB, 'fichepilot_bootstrap_test'),
        uri.replace('mongodb+srv:', 'mongodb:'), unauthenticatedUrl.href, uri + '&tls=false',
        uri + '&ssl=false', uri + '&tlsAllowInvalidCertificates=true', uri + '&W=majority', uri + '#fragment',
        uri.replace('/fichepilot_beta', '/other/../fichepilot_beta'), uri + '#',
        uri.replace('w=majority', 'w=1'), uri.replace('&w=majority', ''), uri.replace(ATLAS_DB, 'admin')]) {
        assert.throws(() => assertAtlasTarget(bad, args), { message: 'Cible Atlas ou confirmation invalide' });
    }
    assert.throws(() => assertAtlasTarget(uri, []));
    assert.throws(() => assertAtlasTarget(uri, ['--confirm-atlas-bootstrap', 'other.example.mongodb.net']));
    assert.throws(() => assertAtlasTarget('not a URI with secret', args), { message: 'Cible Atlas ou confirmation invalide' });
});

test('secrets structurés et topologie contrôlée sans réseau', () => {
    const input = { uri, email: 'founder@example.test', password: 'fake-password', firstName: 'Test', lastName: 'Founder' };
    assert.deepEqual(parseBootstrapInput(JSON.stringify(input)), input);
    assert.throws(() => parseBootstrapInput(JSON.stringify({ ...input, extra: 'x' })));
    assert.throws(() => parseBootstrapInput(JSON.stringify({ ...input, password: '' })));
    assert.throws(() => parseBootstrapInput('secret invalid json'), { message: 'Secrets bootstrap invalides' });
    assert.doesNotThrow(() => assertAtlasConnection(ATLAS_DB, { setName: 'atlas-test', isWritablePrimary: true }));
    assert.throws(() => assertAtlasConnection(ATLAS_DB, { setName: 'atlas-test', isWritablePrimary: false }));
    assert.throws(() => assertAtlasConnection('admin', { msg: 'isdbgrid' }));
});

test('CLI Atlas : entrée invalide refusée sans import Mongoose ni fuite de secrets', () => {
    const script = fileURLToPath(new URL('./bootstrap-atlas.mjs', import.meta.url));
    const result = spawnSync(process.execPath, [script, ...args], { input: 'not a real secret', encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /confirmation/);
    assert.doesNotMatch(result.stderr, /not a real secret/);
});

test('runtime partagé : refuse les cibles arbitraires avant configuration et connexion', async () => {
    const { runBootstrap } = await import('./bootstrap-runtime.mjs');
    const common = { uri, database: ATLAS_DB, markerName: ATLAS_MARKER, args,
        onStage: () => assert.fail('Aucune configuration ni connexion autorisée') };
    await assert.rejects(runBootstrap({ ...common, local: false, args: [] }), /Cible Atlas/);
    await assert.rejects(runBootstrap({ ...common, local: true }), /Cible ou confirmation/);
    await assert.rejects(runBootstrap({ ...common, local: undefined }), /Mode de bootstrap inconnu/);
});

test('Atlas : série serveur 8.0 et seul rôle readWrite sur la base qualifiée', () => {
    const status = { authInfo: { authenticatedUserRoles: [{ role: 'readWrite', db: ATLAS_DB }] } };
    assert.doesNotThrow(() => assertAtlasServerQualification({ version: '8.0.40-patch-1d3ae863dea' }, status));
    assert.doesNotThrow(() => assertAtlasServerQualification({ version: '8.0.41' }, status));
    for (const version of ['8.3.7', '7.0.99', '8.0', '8.0.bad', undefined]) {
        assert.throws(() => assertAtlasServerQualification({ version }, status), /hors qualification/);
    }
    for (const roles of [[], [{ role: 'read', db: ATLAS_DB }],
        [{ role: 'readWrite', db: 'other' }], [{ role: 'readWriteAnyDatabase', db: 'admin' }],
        [{ role: 'readWrite', db: ATLAS_DB }, { role: 'dbAdmin', db: ATLAS_DB }]]) {
        assert.throws(() => assertAtlasServerQualification({ version: '8.0.40' },
            { authInfo: { authenticatedUserRoles: roles } }), /hors qualification/);
    }
    assert.throws(() => assertAtlasServerQualification({ version: '8.0.40' }, {}), /hors qualification/);
});

function fakeDatabase({ initial = [], failUpdate = false } = {}) {
    let record;
    const collections = new Set(initial);
    let writes = 0;
    const marker = {
        async insertOne(value) {
            if (record) throw new Error('duplicate key');
            record = { ...value }; collections.add(ATLAS_MARKER); writes++;
            return { acknowledged: true };
        },
        async updateOne(filter, { $set }) {
            if (failUpdate) throw new Error('unavailable');
            if (record?._id !== filter._id || record.status !== filter.status) return { acknowledged: true, matchedCount: 0 };
            Object.assign(record, $set); writes++;
            return { acknowledged: true, matchedCount: 1 };
        },
    };
    return { db: { collection: () => marker }, names: async () => [...collections], record: () => record, writes: () => writes };
}
const steps = ['schema-indexes', 'operational-indexes', 'system-seeds', 'founder', 'global-governance', 'reference-v9', 'prices-v3', 'invariants'];
const complete = async (advance) => { for (const step of steps) await advance(step); return { users: 1 }; };
const run = (fake, execute = complete) => runLockedBootstrap({ ...fake, markerName: ATLAS_MARKER, onStage() {}, execute });

test('une seule orchestration concurrente, puis refus de réexécution', async () => {
    const fake = fakeDatabase();
    let executions = 0;
    const execute = async (advance) => { executions++; return complete(advance); };
    const results = await Promise.allSettled([run(fake, execute), run(fake, execute)]);
    assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
    assert.equal(executions, 1);
    assert.equal(fake.record()._id, LOCK_ID);
    assert.equal(fake.record().status, 'complete');
    assert.deepEqual(fake.record().report, { users: 1 });
    const writes = fake.writes();
    await assert.rejects(run(fake, execute));
    assert.equal(fake.writes(), writes);
});

test('base non vierge : aucune écriture et aucun seed', async () => {
    const fake = fakeDatabase({ initial: ['users'] });
    await assert.rejects(run(fake, () => assert.fail('seed interdit')));
    assert.equal(fake.writes(), 0);
});

test('échec partiel et perte de connexion : marqueur conservé, aucun rejeu', async () => {
    const fake = fakeDatabase();
    await assert.rejects(run(fake, async (advance) => { await advance(steps[0]); throw new Error('seed failure'); }));
    assert.equal(fake.record().status, 'failed');
    assert.equal(fake.record().stage, steps[0]);
    await assert.rejects(run(fake));
    const unavailable = fakeDatabase({ failUpdate: true });
    await assert.rejects(run(unavailable));
    assert.equal(unavailable.record().status, 'started');
    await assert.rejects(run(unavailable));
});

test('un ordre incohérent ou une séquence incomplète ne peut devenir complete', async () => {
    for (const execute of [async (advance) => advance('founder'), async (advance) => advance(steps[0])]) {
        const fake = fakeDatabase();
        await assert.rejects(run(fake, execute));
        assert.equal(fake.record().status, 'failed');
    }
});


test('runtime : la confirmation de qualification ne donne accès ni à la preuve historique ni à Atlas', async () => {
    const { runBootstrap } = await import('./bootstrap-runtime.mjs');
    const { REHEARSAL_URI, REHEARSAL_DB, MARKER, QUALIFICATION_URI, QUALIFICATION_DB, QUALIFICATION_MARKER } =
        await import('./bootstrap-contract.mjs');
    const common = { local: true, args: ['--confirm-local-qualification'],
        onStage: () => assert.fail('Aucune configuration ni connexion autorisée') };
    await assert.rejects(runBootstrap({ ...common, uri: REHEARSAL_URI, database: REHEARSAL_DB, markerName: MARKER }), /Cible ou confirmation/);
    await assert.rejects(runBootstrap({ ...common, uri: QUALIFICATION_URI, database: QUALIFICATION_DB, markerName: MARKER }), /Cible ou confirmation/);
    await assert.rejects(runBootstrap({ ...common, uri: QUALIFICATION_URI, database: QUALIFICATION_DB, markerName: QUALIFICATION_MARKER,
        args: ['--confirm-local-bootstrap'] }), /Cible ou confirmation/);
    await assert.rejects(runBootstrap({ ...common, uri, database: ATLAS_DB, markerName: ATLAS_MARKER }), /Cible ou confirmation/);
    await assert.rejects(runBootstrap({ ...common, uri, database: ATLAS_DB, markerName: ATLAS_MARKER, local: false }), /Cible Atlas/);
});

test('CLI locale : arguments supplémentaires refusés avant import Mongoose', () => {
    const script = fileURLToPath(new URL('./bootstrap-rehearsal.mjs', import.meta.url));
    for (const cliArgs of [[], ['--confirm-local-qualification', 'mongodb://example.invalid/dev'],
        ['--confirm-local-bootstrap', '--confirm-local-qualification']]) {
        const result = spawnSync(process.execPath, [script, ...cliArgs], { encoding: 'utf8' });
        assert.equal(result.status, 1);
        assert.match(result.stderr, /confirmation/);
    }
});
