import { expect } from '@playwright/test';

const acceptancePath = '/commercial-invitations/accept';
const api = '/api/commercial-invitations/';
const observedPaths = new Set([
  '/api/auth/registration-policy', '/api/auth/refresh', '/api/auth/login',
  '/api/auth/logout', '/api/auth/register',
  api + 'preview', api + 'recipient', api + 'register', api + 'accept',
]);
const observations = new WeakMap();

/** Journal de diagnostic borné : ni URL complète, ni fragment, ni credentials. */
function observeCommercialOnboarding(page) {
  const events = [];
  observations.set(page, events);
  const record = (event) => {
    if (events.length < 80) events.push(event);
  };
  page.on('request', (request) => {
    if (request.isNavigationRequest() && request.resourceType() === 'document') {
      record({ type: 'document-navigation' });
    }
  });
  page.on('response', (response) => {
    const pathname = new URL(response.url()).pathname;
    if (observedPaths.has(pathname)) {
      record({ type: 'response', path: pathname, status: response.status() });
    }
  });
  page.on('requestfailed', (request) => {
    const pathname = new URL(request.url()).pathname;
    if (observedPaths.has(pathname)) {
      record({ type: 'request-failed', path: pathname });
    }
  });
}

async function reportCommercialOnboarding(page, testInfo) {
  if (testInfo.status === testInfo.expectedStatus) return;
  const pathname = new URL(page.url()).pathname;
  const route = [acceptancePath, '/login', '/register', '/workspaces',
    '/onboarding/workspace'].includes(pathname)
    ? pathname
    : '/other';
  const report = JSON.stringify({
    route, events: observations.get(page) ?? [],
  });
  // Les logs CI restent exploitables même sans artifact Playwright.
  console.log('D-020 diagnostic HTTP/navigation (expurgé) : ' + report);
  await testInfo.attach('commercial-onboarding-diagnostic', {
    body: report, contentType: 'application/json',
  });
}

function waitForCommercialResponse(page, pathname) {
  return page.waitForResponse((response) =>
    response.request().method() === 'POST'
    && new URL(response.url()).pathname === pathname);
}

async function openCommercialInvitation(page, token) {
  // Le seul chargement document voulu est l'ouverture du lien reçu.
  const [preview] = await Promise.all([
    waitForCommercialResponse(page, api + 'preview'),
    page.goto(acceptancePath + '#token=' + token),
  ]);
  expect(preview.status(), 'Prévisualisation de l’invitation').toBe(200);
  await expect(page).toHaveURL(/\/commercial-invitations\/accept$/);
  await expect(page.getByRole('heading', {
    name: 'Votre accès privé est prêt à être activé',
  })).toBeVisible();
}

async function switchCommercialAccount(page) {
  const [logout] = await Promise.all([
    waitForCommercialResponse(page, '/api/auth/logout'),
    page.getByRole('button', { name: 'Utiliser un autre compte' }).click(),
  ]);
  expect(logout.status(), 'Déconnexion du compte tiers').toBe(204);
  await expect(page).toHaveURL(/\/login$/);
  // Le texte n'est visible que si le secret est encore dans le runtime.
  await expect(page.getByText(
    'Connectez-vous avec le compte correspondant à l’adresse ayant reçu l’invitation.',
  )).toBeVisible();
}

/** Connexion réellement effectuée par l'UI, puis contrôle des deux API D-020. */
async function loginCommercialRecipient(page, identity) {
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByText(
    'Connectez-vous avec le compte correspondant à l’adresse ayant reçu l’invitation.',
  )).toBeVisible();
  await page.getByLabel('Email').fill(identity.email);
  await page.getByLabel('Mot de passe', { exact: true }).fill(identity.password);

  const loginResponse = waitForCommercialResponse(page, '/api/auth/login');
  const [login, preview, recipient] = await Promise.all([
    loginResponse,
    waitForCommercialResponse(page, api + 'preview'),
    waitForCommercialResponse(page, api + 'recipient'),
    page.getByRole('button', { name: 'Se connecter' }).click(),
    // Ne pas attendre le timeout global si le retour UI n'aboutit pas.
    // Les réponses preview/recipient restent obligatoires et sont écoutées
    // avant le clic ; aucune navigation forcée ni récupération du token.
    loginResponse.then(async (response) => {
      expect(response.status(), 'Connexion du bénéficiaire').toBe(200);
      await expect(page).toHaveURL(/\/commercial-invitations\/accept$/);
      await expect(page.getByRole('button', {
        name: 'Accepter et créer mon espace',
      })).toBeVisible();
    }),
  ]);
  expect(login.status(), 'Connexion du bénéficiaire').toBe(200);
  expect(preview.status(), 'Relecture de l’offre après connexion').toBe(200);
  expect(recipient.status(), 'Vérification HTTP du bénéficiaire').toBe(200);
  expect((await recipient.json()).data.matchesRecipient).toBe(true);
  const accessToken = (await login.json()).data.accessToken;
  expect(typeof accessToken).toBe('string');
  await expect(page).toHaveURL(/\/commercial-invitations\/accept$/);
  await expect(page.getByRole('heading', {
    name: 'Votre accès privé est prêt à être activé',
  })).toBeVisible();
  await expect(page.getByRole('button', {
    name: 'Accepter et créer mon espace',
  })).toBeVisible();
  return accessToken;
}

async function acceptCommercialInvitationThroughUi(page) {
  const [accepted] = await Promise.all([
    waitForCommercialResponse(page, api + 'accept'),
    page.getByRole('button', { name: 'Accepter et créer mon espace' }).click(),
  ]);
  expect(accepted.status(), 'Acceptation effective de l’offre').toBe(201);
  await expect(page).toHaveURL(/\/workspaces\/[0-9a-f]{24}\/dashboard$/);
}

export {
  acceptCommercialInvitationThroughUi, loginCommercialRecipient,
  observeCommercialOnboarding, openCommercialInvitation,
  reportCommercialOnboarding, switchCommercialAccount, waitForCommercialResponse,
};
