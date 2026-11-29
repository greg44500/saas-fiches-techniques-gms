import { defineConfig } from '@playwright/test';

import coreConfig from './playwright.config.js';

// Qualifier le bundle réellement livrable, sans les rechargements du serveur
// de développement (le secret D-020 est volontairement limité au runtime).
// Le profil Core reste disponible et inchangé pour les upgrades futurs.
export default defineConfig({
  ...coreConfig,
  webServer: coreConfig.webServer.map((server) => {
    if (server.name !== 'frontend') return server;
    return {
      ...server,
      command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 5174 --strictPort',
      timeout: 60_000,
    };
  }),
});
