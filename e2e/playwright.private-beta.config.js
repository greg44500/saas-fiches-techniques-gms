import { E2E_PROFILE } from './support/environment.js';
import { createE2ePlaywrightConfig } from './support/playwright-config.js';

// Campagne fermée, sans importer ni appliquer le profil ordinaire.
export default createE2ePlaywrightConfig({
  profile: E2E_PROFILE.PRIVATE_BETA,
  compiled: true,
});
