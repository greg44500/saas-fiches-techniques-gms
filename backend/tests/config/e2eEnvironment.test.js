import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

import {
    DEFAULT_E2E_MONGODB_URI, PRIVATE_BETA_MONGODB_URI, E2E_PROFILE,
    getE2eBackendEnvironment, getE2eMongoUri, getE2eProfile, parseE2ePreparationProfile,
} from '../../../e2e/support/environment.js';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const ordinary = E2E_PROFILE.ORDINARY;
const privateBeta = E2E_PROFILE.PRIVATE_BETA;

describe('profils E2E FichePilot', () => {
    it('applique des cibles et chemins absolus distincts, sans hériter de SMTP ou stockage', () => {
        const input = {
            E2E_MONGODB_URI: DEFAULT_E2E_MONGODB_URI,
            SMTP_HOST: 'mail.example.invalid',
            LOCAL_STORAGE_ROOT_DIR: 'uploads/development',
            UPLOAD_TEMP_DIR: 'uploads/development/tmp',
            CLAMAV_BINARY_PATH: 'custom-clamscan',
        };
        const open = getE2eBackendEnvironment(ordinary, input);
        const closed = getE2eBackendEnvironment(privateBeta, {
            ...input, E2E_MONGODB_URI: PRIVATE_BETA_MONGODB_URI,
        });
        expect(open.MONGODB_URI).toBe(DEFAULT_E2E_MONGODB_URI + '&directConnection=true');
        expect(closed.MONGODB_URI).toBe(PRIVATE_BETA_MONGODB_URI);
        expect(open.PUBLIC_REGISTRATION_ENABLED).toBe('true');
        expect(closed.PUBLIC_REGISTRATION_ENABLED).toBe('false');
        for (const [environment, profile, directory] of [
            [open, ordinary, 'e2e'], [closed, privateBeta, 'e2e-private-beta'],
        ]) {
            expect(environment.FICHEPILOT_E2E_PROFILE).toBe(profile);
            expect(environment.E2E_MONGODB_URI).toBe(environment.MONGODB_URI);
            expect(environment.LOCAL_STORAGE_ROOT_DIR).toBe(path.join(root, 'uploads', directory, 'files'));
            expect(environment.UPLOAD_TEMP_DIR).toBe(path.join(root, 'uploads', directory, 'tmp'));
            expect(environment.SMTP_HOST).toBe('localhost');
            expect(environment.SMTP_PORT).toBe('1025');
            expect(environment.SMTP_SECURE).toBe('false');
            expect(environment.DOTENV_CONFIG_PATH).toBe(path.join(root, '.env.example'));
            expect(environment.DOTENV_CONFIG_OVERRIDE).toBe('');
            expect(environment.ALLOW_DEVELOPMENT_DATA_RESET).toBe('false');
            expect(environment.CLAMAV_BINARY_PATH).toBe('custom-clamscan');
        }
    });

    it.each([
        PRIVATE_BETA_MONGODB_URI,
        PRIVATE_BETA_MONGODB_URI.replace('&directConnection=true', ''),
        PRIVATE_BETA_MONGODB_URI.replace(':27017/', ':27018/'),
        PRIVATE_BETA_MONGODB_URI.replace('private_e2e_test', 'PRIVATE_e2e_test'),
    ])('refuse la base privée dans le profil ordinaire', (uri) => {
        expect(() => getE2eMongoUri(ordinary, { E2E_MONGODB_URI: uri })).toThrow();
    });

    it.each([
        undefined, DEFAULT_E2E_MONGODB_URI,
        PRIVATE_BETA_MONGODB_URI.replace('&directConnection=true', ''),
        PRIVATE_BETA_MONGODB_URI.replace(':27017/', ':27018/'),
    ])('exige la cible privée exacte', (uri) => {
        expect(() => getE2eMongoUri(privateBeta, { E2E_MONGODB_URI: uri })).toThrow();
    });

    it('refuse les profils inconnus et exige une sélection CLI explicite', () => {
        expect(getE2eProfile({})).toBe(ordinary);
        expect(getE2eProfile({ FICHEPILOT_E2E_PROFILE: privateBeta })).toBe(privateBeta);
        expect(() => getE2eProfile({ FICHEPILOT_E2E_PROFILE: 'unknown' })).toThrow();
        expect(() => getE2eBackendEnvironment('unknown', {})).toThrow();
        expect(parseE2ePreparationProfile([])).toBe(ordinary);
        expect(parseE2ePreparationProfile(['--profile=private-beta'])).toBe(privateBeta);
        for (const args of [['--profile=unknown'], ['--profile=private-beta', 'extra']]) {
            expect(() => parseE2ePreparationProfile(args)).toThrow();
        }
    });

    it.each([
        [[], PRIVATE_BETA_MONGODB_URI.replace(':27017/', ':1/')],
        [['--profile=private-beta'], DEFAULT_E2E_MONGODB_URI.replace(':27017/', ':1/')],
        [['--profile=unknown'], DEFAULT_E2E_MONGODB_URI.replace(':27017/', ':1/')],
    ])('le CLI refuse un profil ou une cible incompatibles avant connexion', (args, uri) => {
        const result = spawnSync(process.execPath, [
            path.join(root, 'scripts/e2e/prepareE2eEnvironment.js'), ...args,
        ], {
            cwd: root,
            env: { ...process.env, E2E_MONGODB_URI: uri },
            encoding: 'utf8',
            timeout: 5000,
        });
        expect(result.error).toBeUndefined();
        expect(result.status).toBe(1);
        expect(result.stderr).toContain('Échec de la préparation E2E');
    });
});
