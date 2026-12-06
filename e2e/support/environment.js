import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { inspectTestMongoTarget } from '../../backend/utils/testMongoTarget.js';

const E2E_BACKEND_ORIGIN = 'http://127.0.0.1:5100';
const E2E_FRONTEND_ORIGIN = 'http://127.0.0.1:5174';
const DEFAULT_E2E_MONGODB_URI =
  'mongodb://127.0.0.1:27017/saas_fiches_techniques_gms_e2e_test?replicaSet=rs0';

const PRIVATE_BETA_MONGODB_URI =
  'mongodb://127.0.0.1:27017/saas_fiches_techniques_gms_private_e2e_test?replicaSet=rs0&directConnection=true';
const PRIVATE_BETA_DATABASE = inspectTestMongoTarget(PRIVATE_BETA_MONGODB_URI, 'e2e').database;
const repositoryRoot = fileURLToPath(new URL('../../', import.meta.url));

const E2E_PROFILE = Object.freeze({
  ORDINARY: 'ordinary',
  PRIVATE_BETA: 'private-beta',
});

function assertE2eProfile(profile) {
  if (!Object.values(E2E_PROFILE).includes(profile)) {
    throw new Error('Profil E2E inconnu.');
  }
  return profile;
}

function getE2eProfile(source = process.env) {
  return assertE2eProfile(source.FICHEPILOT_E2E_PROFILE ?? E2E_PROFILE.ORDINARY);
}

function parseE2ePreparationProfile(args) {
  if (args.length === 0) return E2E_PROFILE.ORDINARY;
  if (args.length === 1 && args[0] === '--profile=private-beta') {
    return E2E_PROFILE.PRIVATE_BETA;
  }
  throw new Error('Profil de préparation E2E invalide.');
}

const E2E_FOUNDER = Object.freeze({
  firstName: 'E2E',
  lastName: 'Founder',
  email: 'founder.e2e@example.test',
  password: 'Cobalt river quartz 2026 # Founder',
});

function getDatabaseName(mongodbUri) {
  try {
    const parsedUri = new URL(mongodbUri);
    return decodeURIComponent(parsedUri.pathname.replace(/^\//, ''));
  } catch {
    return '';
  }
}

/** Le profil ordinaire ne peut jamais cibler la base réservée au privé. */
function assertSafeE2eMongoUri(mongodbUri, profile = E2E_PROFILE.ORDINARY) {
  assertE2eProfile(profile);
  const target = inspectTestMongoTarget(mongodbUri, 'e2e');
  if (profile === E2E_PROFILE.PRIVATE_BETA) {
    if (mongodbUri !== PRIVATE_BETA_MONGODB_URI) {
      throw new Error('La campagne bêta privée exige sa cible MongoDB dédiée.');
    }
  } else if (target.database.toLowerCase() === PRIVATE_BETA_DATABASE) {
    throw new Error('La cible MongoDB privée est réservée à sa campagne E2E.');
  }
  return target.uri;
}

function getE2eMongoUri(profile = getE2eProfile(), source = process.env) {
  assertE2eProfile(profile);
  const uri = profile === E2E_PROFILE.PRIVATE_BETA
    ? source.E2E_MONGODB_URI
    : source.E2E_MONGODB_URI?.trim() || DEFAULT_E2E_MONGODB_URI;
  return assertSafeE2eMongoUri(uri, profile);
}

function getE2eBackendEnvironment(profile = getE2eProfile(), source = process.env) {
  const mongodbUri = getE2eMongoUri(profile, source);
  const privateBeta = profile === E2E_PROFILE.PRIVATE_BETA;
  const storageDirectory = path.join(repositoryRoot, 'uploads', privateBeta ? 'e2e-private-beta' : 'e2e');
  return {
    FICHEPILOT_E2E_PROFILE: profile,
    E2E_MONGODB_URI: mongodbUri,
    DOTENV_CONFIG_PATH: path.join(repositoryRoot, '.env.example'),
    // Empty (falsy) even for dotenv versions treating the env value as a string.
    DOTENV_CONFIG_OVERRIDE: '',
    NODE_ENV: 'test',
    PORT: '5100',
    HTTP_BIND_HOST: '127.0.0.1',
    HTTP_TRUST_PROXY: 'none',
    PUBLIC_REGISTRATION_ENABLED: privateBeta ? 'false' : 'true',
    CLIENT_URL: E2E_FRONTEND_ORIGIN,
    MONGODB_URI: mongodbUri,
    JWT_ACCESS_SECRET: 'e2e_test_jwt_access_secret_0123456789abcdef',
    JWT_ACCESS_EXPIRES_IN: '15m',
    JWT_ACCESS_ISSUER: 'saas-core-api',
    JWT_ACCESS_AUDIENCE: 'saas-core-api',
    REFRESH_TOKEN_EXPIRES_IN_DAYS: '7',
    PASSWORD_RESET_TOKEN_EXPIRES_IN_MINUTES: '15',
    WORKSPACE_OWNERSHIP_TRANSFER_AUTHORIZATION_TTL_HOURS: '24',
    SMTP_HOST: 'localhost',
    SMTP_PORT: '1025',
    SMTP_SECURE: 'false',
    SMTP_USER: 'e2e-user',
    SMTP_PASSWORD: 'e2e-password',
    SMTP_FROM_EMAIL: 'no-reply@example.test',
    SMTP_FROM_NAME: 'SAAS Core E2E',
    UPLOAD_MAX_FILE_SIZE_BYTES: '5242880',
    FILE_RETENTION_DAYS: '30',
    FILE_STORAGE_PROVIDER: 'local',
    LOCAL_STORAGE_ROOT_DIR: path.join(storageDirectory, 'files'),
    UPLOAD_TEMP_DIR: path.join(storageDirectory, 'tmp'),
    // L’antivirus reste obligatoire ; un chemin local peut être transmis
    // explicitement aux E2E Windows sans toucher à la politique backend.
    CLAMAV_BINARY_PATH: source.CLAMAV_BINARY_PATH?.trim() || 'clamscan',
    CLAMAV_SCAN_TIMEOUT_MS: '30000',
    UPLOAD_TEMP_FILE_MAX_AGE_MINUTES: '60',
    TRIAL_IDENTITY_SECRET: 'e2e_test_trial_identity_secret_0123456789abcdef',
    E2E_BYPASS_RATE_LIMITS: 'true',
    ALLOW_DEVELOPMENT_DATA_RESET: 'false',
  };
}

function applyE2eBackendEnvironment(profile = getE2eProfile()) {
  const environment = getE2eBackendEnvironment(profile);

  for (const [key, value] of Object.entries(environment)) {
    process.env[key] = value;
  }

  return environment;
}

export {
  DEFAULT_E2E_MONGODB_URI,
  PRIVATE_BETA_MONGODB_URI,
  E2E_PROFILE,
  E2E_BACKEND_ORIGIN,
  E2E_FOUNDER,
  E2E_FRONTEND_ORIGIN,
  applyE2eBackendEnvironment,
  assertSafeE2eMongoUri,
  getDatabaseName,
  getE2eBackendEnvironment,
  getE2eMongoUri,
  getE2eProfile,
  parseE2ePreparationProfile,
};
