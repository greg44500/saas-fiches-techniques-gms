import { expect, test } from '@playwright/test';

import { loginWithIdentity, registerAndLogin } from '../support/auth.js';
import { createFirstWorkspaceAndOpenDashboard } from '../support/workspace.js';

test('owner archive son workspace jetable et il sort des espaces utilisables', async ({ page }) => {
  const identity = await registerAndLogin(page);
  const { dashboardUrl, workspaceName } = await createFirstWorkspaceAndOpenDashboard(page);
  const settingsUrl = dashboardUrl.replace(/\/dashboard$/, '/settings');
  const workspaceId = new URL(dashboardUrl).pathname.split('/')[2];

  await page.goto(settingsUrl);
  await expect(
    page.getByRole('heading', { name: 'Paramètres du workspace' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Archiver ce workspace' }).click();

  const dialog = page.getByRole('dialog');
  await expect(
    dialog.getByRole('heading', { name: 'Confirmer l’archivage du workspace' }),
  ).toBeVisible();

  await dialog.getByLabel('Nom du workspace').fill(workspaceName);
  await dialog.getByLabel('Mot de passe actuel').fill(identity.password);
  const [archived] = await Promise.all([
    page.waitForResponse((response) =>
      response.request().method() === 'POST'
      && new URL(response.url()).pathname === `/api/workspaces/${workspaceId}/archive`),
    dialog.getByRole('button', { name: 'Archiver définitivement ce workspace' }).click(),
  ]);
  expect(archived.status(), 'Archivage confirmé par le backend').toBe(200);
  expect((await archived.json()).data.workspace.status).toBe('archived');

  // Comme ce compte jetable ne possédait qu'un seul workspace, la liste
  // utilisable devient vide et l'application revient vers l'onboarding.
  await expect(page).toHaveURL(/\/onboarding\/workspace$/);
  await expect(
    page.getByRole('heading', { name: 'Créez votre workspace' }),
  ).toBeVisible();

  const accessToken = await loginWithIdentity(page, identity);
  const headers = { Authorization: 'Bearer ' + accessToken };
  const list = await page.request.get('/api/workspaces', { headers });
  expect(list.status()).toBe(200);
  expect((await list.json()).data.workspaces).toHaveLength(0);
  const direct = await page.request.get('/api/workspaces/' + workspaceId, { headers });
  expect(direct.status()).toBe(403);
  await page.goto(dashboardUrl);
  await expect(page.getByRole('heading', { name: 'Accès refusé' })).toBeVisible();
});
