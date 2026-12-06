import { E2E_PROFILE } from './support/environment.js';
import { createE2ePlaywrightConfig } from './support/playwright-config.js';

// Qualifie le bundle livrable sans rechargement HMR.
export default createE2ePlaywrightConfig({
  profile: E2E_PROFILE.ORDINARY,
  compiled: true,
});
