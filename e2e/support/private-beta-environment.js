import {
  E2E_PROFILE, PRIVATE_BETA_MONGODB_URI, getE2eBackendEnvironment,
} from './environment.js';

function getPrivateBetaEnvironment() {
  return getE2eBackendEnvironment(E2E_PROFILE.PRIVATE_BETA);
}

export { PRIVATE_BETA_MONGODB_URI, getPrivateBetaEnvironment };
