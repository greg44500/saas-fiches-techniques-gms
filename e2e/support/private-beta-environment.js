import { getE2eBackendEnvironment } from './environment.js';

// A dedicated database, never the ordinary E2E database or a caller's URI.
const PRIVATE_BETA_MONGODB_URI =
  'mongodb://127.0.0.1:27017/saas_fiches_techniques_gms_private_e2e_test?replicaSet=rs0&directConnection=true';

function getPrivateBetaEnvironment() {
  if (process.env.E2E_MONGODB_URI !== PRIVATE_BETA_MONGODB_URI) {
    throw new Error('La campagne bêta privée exige sa cible MongoDB dédiée.');
  }
  return {
    ...getE2eBackendEnvironment(),
    PUBLIC_REGISTRATION_ENABLED: 'false',
    LOCAL_STORAGE_ROOT_DIR: 'uploads/e2e-private-beta/files',
    UPLOAD_TEMP_DIR: 'uploads/e2e-private-beta/tmp',
  };
}

export { PRIVATE_BETA_MONGODB_URI, getPrivateBetaEnvironment };
