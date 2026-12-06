import {
    describe,
    expect,
    it,
} from 'vitest';

import {
    validateEnvironment,
} from '../../config/env.js';

const createValidEnvironment = (overrides = {}) => ({
    NODE_ENV: 'test',
    PORT: '5000',
    CLIENT_URL: 'http://localhost:5173',
    MONGODB_URI: 'mongodb://127.0.0.1:27017/saas-core-api?replicaSet=rs0',
    JWT_ACCESS_SECRET: 'a'.repeat(32),
    JWT_ACCESS_EXPIRES_IN: '15m',
    JWT_ACCESS_ISSUER: 'saas-core-api',
    JWT_ACCESS_AUDIENCE: 'saas-core-api',
    REFRESH_TOKEN_EXPIRES_IN_DAYS: '7',
    PASSWORD_RESET_TOKEN_EXPIRES_IN_MINUTES: '15',
    WORKSPACE_OWNERSHIP_TRANSFER_AUTHORIZATION_TTL_HOURS: '24',
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: '587',
    SMTP_SECURE: 'false',
    SMTP_USER: 'smtp-user',
    SMTP_PASSWORD: 'smtp-password',
    SMTP_FROM_EMAIL: 'no-reply@test.local',
    SMTP_FROM_NAME: 'SAAS Core',
    UPLOAD_MAX_FILE_SIZE_BYTES: '5242880',
    FILE_RETENTION_DAYS: '30',
    FILE_STORAGE_PROVIDER: 'local',
    LOCAL_STORAGE_ROOT_DIR: 'uploads/files',
    UPLOAD_TEMP_DIR: 'uploads/tmp',
    CLAMAV_BINARY_PATH: 'clamscan',
    CLAMAV_SCAN_TIMEOUT_MS: '30000',
    UPLOAD_TEMP_FILE_MAX_AGE_MINUTES: '60',
    TRIAL_IDENTITY_SECRET: 'b'.repeat(32),
    ALLOW_DEVELOPMENT_DATA_RESET: 'false',
    ...overrides,
});

describe('validateEnvironment', () => {
    it('conserve l’inscription publique par défaut et valide le mode privé explicite', () => {
        expect(validateEnvironment(createValidEnvironment()).data.PUBLIC_REGISTRATION_ENABLED).toBe(true);
        expect(validateEnvironment(createValidEnvironment({ PUBLIC_REGISTRATION_ENABLED: 'false' })).data.PUBLIC_REGISTRATION_ENABLED).toBe(false);
        expect(validateEnvironment(createValidEnvironment({ PUBLIC_REGISTRATION_ENABLED: 'yes' })).success).toBe(false);
    });

    it('ne fait confiance à aucun proxy par défaut', () => {
        const result = validateEnvironment(createValidEnvironment());
        expect(result.success).toBe(true);
        expect(result.data.HTTP_TRUST_PROXY).toBe('none');
        expect(result.data.HTTP_BIND_HOST).toBeUndefined();
    });

    it.each(['127.0.0.1', '::1'])('accepte le proxy local avec écoute %s', (host) => {
        const result = validateEnvironment(createValidEnvironment({
            HTTP_TRUST_PROXY: 'loopback',
            HTTP_BIND_HOST: host,
        }));
        expect(result.success).toBe(true);
    });

    it.each([undefined, '0.0.0.0', '::', '192.0.2.1'])(
        'refuse le proxy local sans écoute loopback : %s',
        (host) => {
            const result = validateEnvironment(createValidEnvironment({
                HTTP_TRUST_PROXY: 'loopback',
                HTTP_BIND_HOST: host,
            }));
            expect(result.success).toBe(false);
        },
    );

    it('refuse une confiance globale et un hostname comme interface', () => {
        expect(validateEnvironment(createValidEnvironment({
            HTTP_TRUST_PROXY: 'true',
        })).success).toBe(false);
        expect(validateEnvironment(createValidEnvironment({
            HTTP_BIND_HOST: 'localhost',
        })).success).toBe(false);
    });

    it('refuse SMTP externe dans les tests mais le conserve en développement', () => {
        const smtpHost = 'smtp-relay.example.com';
        expect(validateEnvironment(createValidEnvironment({
            SMTP_HOST: smtpHost,
        })).success).toBe(false);
        expect(validateEnvironment(createValidEnvironment({
            NODE_ENV: 'development',
            SMTP_HOST: smtpHost,
        })).success).toBe(true);
    });

    it('désactive le bypass E2E lorsque le flag est absent', () => {
        const result = validateEnvironment(
            createValidEnvironment(),
        );

        expect(result.success).toBe(true);
        if (!result.success) return;

        expect(result.data.E2E_BYPASS_RATE_LIMITS).toBe(false);
    });

    it('laisse le bypass E2E désactivé lorsque le flag vaut false', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                E2E_BYPASS_RATE_LIMITS: 'false',
            }),
        );

        expect(result.success).toBe(true);
        if (!result.success) return;

        expect(result.data.E2E_BYPASS_RATE_LIMITS).toBe(false);
    });

    it.each([
        ['production', 'https://app.example.com'],
        ['development', 'http://localhost:5173'],
    ])(
        'refuse le bypass E2E lorsque NODE_ENV=%s',
        (nodeEnv, clientUrl) => {
            const result = validateEnvironment(
                createValidEnvironment({
                    NODE_ENV: nodeEnv,
                    CLIENT_URL: clientUrl,
                    MONGODB_URI:
                        'mongodb://127.0.0.1:27017/saas_core_e2e_test?replicaSet=rs0',
                    E2E_BYPASS_RATE_LIMITS: 'true',
                }),
            );

            expect(result.success).toBe(false);
            if (result.success) return;

            expect(
                result.error.issues.some(
                    (issue) => issue.path[0]
                        === 'E2E_BYPASS_RATE_LIMITS',
                ),
            ).toBe(true);
        },
    );

    it('refuse le bypass E2E sur une base test non dédiée E2E', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'test',
                MONGODB_URI:
                    'mongodb://127.0.0.1:27017/saas_core_test?replicaSet=rs0',
                E2E_BYPASS_RATE_LIMITS: 'true',
            }),
        );

        expect(result.success).toBe(false);
        if (result.success) return;

        expect(
            result.error.issues.some(
                (issue) => issue.path[0]
                    === 'E2E_BYPASS_RATE_LIMITS',
            ),
        ).toBe(true);
    });

    it('autorise le bypass E2E sur une base *_e2e_test', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'test',
                MONGODB_URI:
                    'mongodb://127.0.0.1:27017/saas_core_e2e_test?replicaSet=rs0',
                E2E_BYPASS_RATE_LIMITS: 'true',
            }),
        );

        expect(result.success).toBe(true);
        if (!result.success) return;

        expect(result.data.E2E_BYPASS_RATE_LIMITS).toBe(true);
    });

    it('accepte une configuration de production sans placeholders', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'production',
                CLIENT_URL: 'https://app.example.com',
            }),
        );

        expect(result.success).toBe(true);
    });

    it('refuse une durée de reset supérieure au plafond de 15 minutes', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                PASSWORD_RESET_TOKEN_EXPIRES_IN_MINUTES: '30',
            }),
        );

        expect(result.success).toBe(false);
    });

    it('refuse une autorisation de transfert supérieure à 24 heures', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                WORKSPACE_OWNERSHIP_TRANSFER_AUTHORIZATION_TTL_HOURS: '25',
            }),
        );

        expect(result.success).toBe(false);
        if (result.success) return;

        expect(
            result.error.issues.some(
                (issue) => issue.path[0]
                    === 'WORKSPACE_OWNERSHIP_TRANSFER_AUTHORIZATION_TTL_HOURS',
            ),
        ).toBe(true);
    });

    it.each([
        [
            'JWT_ACCESS_SECRET',
            'replace_with_a_long_random_secret',
        ],
        [
            'TRIAL_IDENTITY_SECRET',
            'replace_with_a_dedicated_long_random_secret',
        ],
        [
            'SMTP_USER',
            'your_smtp_username',
        ],
        [
            'SMTP_PASSWORD',
            'your_smtp_password',
        ],
    ])(
        'refuse le placeholder de %s en production',
        (field, placeholder) => {
            const result = validateEnvironment(
                createValidEnvironment({
                    NODE_ENV: 'production',
                    CLIENT_URL: 'https://app.example.com',
                    [field]: placeholder,
                }),
            );

            expect(result.success).toBe(false);

            if (result.success) {
                return;
            }

            expect(
                result.error.issues.some(
                    (issue) => issue.path[0] === field,
                ),
            ).toBe(true);
        },
    );

    it('refuse une CLIENT_URL HTTP en production', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'production',
                CLIENT_URL: 'http://app.example.com',
            }),
        );

        expect(result.success).toBe(false);

        if (result.success) {
            return;
        }

        expect(
            result.error.issues.some(
                (issue) => issue.path[0] === 'CLIENT_URL',
            ),
        ).toBe(true);
    });

    it('refuse d’activer une capacité de reset de données en production', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'production',
                CLIENT_URL: 'https://app.example.com',
                ALLOW_DEVELOPMENT_DATA_RESET: 'true',
            }),
        );

        expect(result.success).toBe(false);

        if (result.success) {
            return;
        }

        expect(
            result.error.issues.some(
                (issue) => issue.path[0] === 'ALLOW_DEVELOPMENT_DATA_RESET',
            ),
        ).toBe(true);
    });

    it('autorise les valeurs d’exemple hors production pour faciliter le développement local', () => {
        const result = validateEnvironment(
            createValidEnvironment({
                NODE_ENV: 'development',
                JWT_ACCESS_SECRET:
                    'replace_with_a_long_random_secret',
                TRIAL_IDENTITY_SECRET:
                    'replace_with_a_dedicated_long_random_secret',
                SMTP_USER: 'your_smtp_username',
                SMTP_PASSWORD: 'your_smtp_password',
            }),
        );

        expect(result.success).toBe(true);
    });
});
