import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  PRIVATE_BETA_MONGODB_URI, getPrivateBetaEnvironment,
} from '../../e2e/support/private-beta-environment.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const e2e = fileURLToPath(new URL('../../e2e/', import.meta.url));

// Never inherit an arbitrary target, even if the caller has a test URI set.
process.env.E2E_MONGODB_URI = PRIVATE_BETA_MONGODB_URI;
const environment = { ...process.env, ...getPrivateBetaEnvironment() };

function run(args, cwd) {
  const result = spawnSync(process.execPath, args, {
    cwd, env: environment, stdio: 'inherit',
  });
  if (result.error || result.status !== 0) {
    throw new Error('Échec de la campagne E2E bêta privée.');
  }
}

// Same guarded preparation as ordinary E2E; no HTTP listener or SMTP delivery.
run(['scripts/e2e/prepareE2eEnvironment.js', '--profile=private-beta'], root);
run(['node_modules/@playwright/test/cli.js', 'test',
  '--config=playwright.private-beta.config.js'], e2e);
