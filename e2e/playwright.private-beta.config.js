import { defineConfig } from '@playwright/test';

import ordinaryConfig from './playwright.fichepilot.config.js';
import { getPrivateBetaEnvironment } from './support/private-beta-environment.js';

const environment = getPrivateBetaEnvironment();

// Separate test directory and server lifecycle. Ordinary E2E remain open.
export default defineConfig({
  ...ordinaryConfig,
  testDir: './private-tests',
  outputDir: './test-results/private-beta',
  webServer: ordinaryConfig.webServer.map((server) =>
    server.name === 'backend' ? { ...server, env: environment } : server),
});
