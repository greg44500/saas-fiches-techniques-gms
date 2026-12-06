import { E2E_PROFILE } from './support/environment.js';
import { createE2ePlaywrightConfig } from './support/playwright-config.js';

// Profil historique de développement, toujours disponible.
export default createE2ePlaywrightConfig({
  profile: E2E_PROFILE.ORDINARY,
  compiled: false,
});
