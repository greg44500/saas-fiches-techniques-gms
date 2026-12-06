import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { defineConfig, devices } from '@playwright/test';

import {
  E2E_BACKEND_ORIGIN,
  E2E_FRONTEND_ORIGIN,
  E2E_PROFILE,
  applyE2eBackendEnvironment,
} from './environment.js';

const e2eDirectory = fileURLToPath(new URL('../', import.meta.url));
const repositoryRoot = path.resolve(e2eDirectory, '..');
const frontendDirectory = path.join(repositoryRoot, 'frontend');

// Apply the explicit profile before Playwright loads test modules: fixtures
// and child servers must inherit the same DB, SMTP and absolute storage paths.
function createE2ePlaywrightConfig({ profile, compiled }) {
  const environment = applyE2eBackendEnvironment(profile);
  const privateBeta = profile === E2E_PROFILE.PRIVATE_BETA;
  const isCi = Boolean(process.env.CI);
  return defineConfig({
    testDir: privateBeta ? './private-tests' : './tests',
    ...(privateBeta ? { outputDir: './test-results/private-beta' } : {}),
    fullyParallel: false,
    workers: 1,
    retries: 0,
    forbidOnly: isCi,
    reporter: isCi
      ? [['line'], ['html', { open: 'never' }]]
      : 'list',
    use: {
      baseURL: E2E_FRONTEND_ORIGIN,
      trace: 'retain-on-failure',
      screenshot: 'only-on-failure',
      video: 'retain-on-failure',
    },
    projects: [
      {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'] },
      },
    ],
    webServer: [
      {
        name: 'backend',
        command: 'npm run start',
        cwd: repositoryRoot,
        env: environment,
        url: `${E2E_BACKEND_ORIGIN}/api/health`,
        reuseExistingServer: false,
        timeout: 30_000,
      },
      {
        name: 'frontend',
        command: compiled
          ? 'npm run build && npm run preview -- --host 127.0.0.1 --port 5174 --strictPort'
          : 'npm run dev -- --host 127.0.0.1 --port 5174',
        cwd: frontendDirectory,
        env: {
          // The fixture process is test; the compiled frontend must remain production.
          NODE_ENV: compiled ? 'production' : 'development',
          VITE_API_PROXY_TARGET: E2E_BACKEND_ORIGIN,
        },
        url: E2E_FRONTEND_ORIGIN,
        reuseExistingServer: false,
        timeout: compiled ? 60_000 : 30_000,
      },
    ],
  });
}

export { createE2ePlaywrightConfig };
