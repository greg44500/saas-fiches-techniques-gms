import { describe, expect, it } from 'vitest';
import { assertConnectedTestDatabase, inspectTestMongoTarget } from '../../utils/testMongoTarget.js';
import { assertSafeE2eMongoUri } from '../../../e2e/support/environment.js';

const local = 'mongodb://127.0.0.1:27017/';
const uri = (name) => local + name + '?replicaSet=rs0';

describe('isolation MongoDB des tests', () => {
    it.each(['saas_core_test', 'saas_fiches_techniques_gms_test'])('autorise %s en intégration', (name) => {
        const target = inspectTestMongoTarget(uri(name), 'integration');
        expect(target.database).toBe(name);
        expect(target.uri).toBe(uri(name) + '&directConnection=true');
    });

    it.each(['saas_core_e2e_test', 'saas_fiches_techniques_gms_e2e_test'])('autorise %s en E2E seulement', (name) => {
        expect(assertSafeE2eMongoUri(uri(name))).toBe(uri(name) + '&directConnection=true');
        expect(() => inspectTestMongoTarget(uri(name), 'integration')).toThrow();
    });

    it.each([
        uri('fichepilot_bootstrap_test'), uri('app_dev'), uri('app_test_backup'),
        uri('app_e2e_test'), uri('app_test') + '&directConnection=false',
        uri('app_test') + '&replicaSet=rs0', uri('app_test') + '&dbName=admin',
        uri('app_test').replace('127.0.0.1', '192.0.2.1'),
        uri('app_test').replace('127.0.0.1', 'localhost'),
        uri('app_test').replace('127.0.0.1:27017', '127.0.0.1:27017,192.0.2.1:27017'),
        'mongodb+srv://cluster.example.invalid/app_test?replicaSet=rs0',
        local + 'app_test?replicaSet=other', local + 'app_test?replicaSet=true',
        local + 'app_dev?replicaSet=rs0&appName=_test',
        local + 'app_dev/../app_test?replicaSet=rs0',
    ])('refuse une cible intégration ambiguë ou dangereuse', (value) => {
        expect(() => inspectTestMongoTarget(value, 'integration')).toThrow('Sécurité MongoDB tests');
    });

    it.each([uri('app_test'), uri('app_bootstrap_e2e_test'),
        'mongodb+srv://cluster.example.invalid/app_e2e_test?replicaSet=rs0',
        uri('app_e2e_test') + '&directConnection=false'])('refuse la cible E2E incompatible', (value) => {
        expect(() => assertSafeE2eMongoUri(value)).toThrow();
    });

    it('contrôle aussi la connexion effective avant nettoyage', () => {
        const target = inspectTestMongoTarget(uri('app_test'), 'integration');
        const connection = {
            readyState: 1, db: { databaseName: 'app_test' }, host: '127.0.0.1', port: 27017,
            getClient: () => ({ options: { directConnection: true, replicaSet: 'rs0' } }),
        };
        expect(() => assertConnectedTestDatabase(connection, target)).not.toThrow();
        for (const patch of [{ db: { databaseName: 'app_dev' } }, { readyState: 0 },
            { host: '192.0.2.1' }, { port: 27018 },
            { getClient: () => ({ options: { directConnection: false, replicaSet: 'rs0' } }) }]) {
            expect(() => assertConnectedTestDatabase({ ...connection, ...patch }, target)).toThrow();
        }
    });
});
