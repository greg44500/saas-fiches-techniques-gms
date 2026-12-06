import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import { inspectTestMongoTarget } from './backend/utils/testMongoTarget.js';

export default defineConfig(({ mode }) => {
    const loaded = loadEnv(mode, process.cwd(), '');
    const target = inspectTestMongoTarget(loaded.MONGODB_URI, 'integration');
    return {
        test: {
            env: {
                ...loaded,
                MONGODB_URI: target.uri,
                ALLOW_DEVELOPMENT_DATA_RESET: 'false',
                E2E_BYPASS_RATE_LIMITS: 'false',
                NODE_ENV: 'test',
                HTTP_TRUST_PROXY: 'none',
                PUBLIC_REGISTRATION_ENABLED: 'true',
                HTTP_BIND_HOST: '127.0.0.1',
                SMTP_HOST: '127.0.0.1',
                SMTP_PORT: '1025',
                SMTP_SECURE: 'false',
                SMTP_USER: 'vitest-user',
                SMTP_PASSWORD: 'vitest-password',
                SMTP_FROM_EMAIL: 'no-reply@example.test',
                SMTP_FROM_NAME: 'SAAS Core Vitest',
                LOCAL_STORAGE_ROOT_DIR: 'uploads/vitest/files',
                UPLOAD_TEMP_DIR: 'uploads/vitest/tmp',
            },
            // Backend integration tests share one MongoDB test database.
            // Serializing files prevents one test file from deleting another's fixtures.
            fileParallelism: false,
        },
    };
});