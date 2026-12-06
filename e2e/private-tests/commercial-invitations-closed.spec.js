import { randomBytes, randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

import { AuthIdentity } from '../../backend/modules/authIdentities/authIdentity.model.js';
import { LEGAL_ACCEPTANCE_SOURCE } from '../../backend/constants/legalDocuments.constants.js';
import { CommercialInvitation } from '../../backend/modules/commercialInvitation/commercialInvitation.model.js';
import { LegalAcceptance } from '../../backend/modules/legalAcceptance/legalAcceptance.model.js';
import { Role } from '../../backend/modules/role/role.model.js';
import { Subscription } from '../../backend/modules/subscriptions/subscription.model.js';
import { User } from '../../backend/modules/users/user.model.js';
import { WorkspaceMember } from '../../backend/modules/workspaceMember/workspaceMember.model.js';
import { Workspace } from '../../backend/modules/workspace/workspace.model.js';
import { provisionCommercialInvitation } from '../support/commercial-invitation-fixtures.js';
import { E2E_PASSWORD, loginWithIdentity } from '../support/auth.js';
import {
  acceptCommercialInvitationThroughUi, loginCommercialRecipient,
  observeCommercialOnboarding, openCommercialInvitation,
  reportCommercialOnboarding, waitForCommercialResponse,
} from '../support/commercial-onboarding.js';
import { provisionDossierOwnerWorkspace, withE2eDatabase } from '../support/dossier-fixtures.js';

const bearer = (token) => ({ Authorization: 'Bearer ' + token });
const registration = (identity) => ({ ...identity, legalAccepted: true });
const newIdentity = () => ({
  firstName: 'Beta', lastName: 'E2E',
  email: 'closed.' + randomUUID() + '@example.test', password: E2E_PASSWORD,
});

test.beforeEach(async ({ page, request }) => {
  observeCommercialOnboarding(page);
  const response = await request.get('/api/auth/registration-policy');
  expect(response.status()).toBe(200);
  expect(response.headers()['cache-control']).toBe('no-store');
  expect((await response.json()).data.publicRegistrationEnabled).toBe(false);
});
test.afterEach(({ page }, testInfo) => reportCommercialOnboarding(page, testInfo));

test('bêta fermée : inscription directe et secrets commerciaux invalides refusés sans création', async ({ page }) => {
  const uninvited = newIdentity();
  const invitation = await provisionCommercialInvitation();
  const expired = await provisionCommercialInvitation({
    now: new Date(Date.now() - 8 * 86400000),
  });

  await page.goto('/login');
  await expect(page.getByText('La création de compte est actuellement réservée aux personnes invitées.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Créer un compte' })).toHaveCount(0);
  await page.goto('/register');
  await expect(page.getByText('Les inscriptions sont actuellement réservées aux personnes invitées.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Créer mon compte' })).toHaveCount(0);

  const direct = await page.request.post('/api/auth/register', {
    data: registration(uninvited),
  });
  expect(direct.status()).toBe(403);
  const directWithToken = await page.request.post('/api/auth/register', {
    data: { ...registration(invitation.identity), token: invitation.token },
  });
  expect(directWithToken.status()).toBe(403);

  for (const [identity, token, status] of [
    [uninvited, invitation.token, 403],
    [invitation.identity, randomBytes(32).toString('hex'), 404],
    [expired.identity, expired.token, 404],
  ]) {
    const response = await page.request.post('/api/commercial-invitations/register', {
      data: { ...registration(identity), token },
    });
    expect(response.status()).toBe(status);
  }
  await withE2eDatabase(async () => {
    for (const identity of [uninvited, invitation.identity, expired.identity]) {
      expect(await User.exists({ emailCanonical: identity.email })).toBeNull();
    }
    const current = await CommercialInvitation.findById(invitation.invitationId);
    expect(current.status).toBe('pending');
    expect(current.workspace).toBeNull();
    expect(current.subscription).toBeNull();
  });
});

test('bêta fermée : nouveau bénéficiaire, acceptation UI, offre effective et isolation', async ({ page }) => {
  test.slow();
  const context = await provisionCommercialInvitation();
  const { identity, token } = context;
  await openCommercialInvitation(page, token);
  await page.getByRole('link', { name: 'Créer mon compte' }).click();

  await page.getByLabel('Prénom').fill(identity.firstName);
  await page.getByLabel('Nom', { exact: true }).fill(identity.lastName);
  await page.getByLabel('Email').fill(identity.email);
  await page.getByLabel('Mot de passe', { exact: true }).fill(identity.password);
  await page.getByLabel('Confirmer le mot de passe').fill(identity.password);
  await page.getByRole('checkbox', { name: /J’accepte les/i }).click();
  const [registered] = await Promise.all([
    waitForCommercialResponse(page, '/api/commercial-invitations/register'),
    page.getByRole('button', { name: 'Créer mon compte' }).click(),
  ]);
  expect(registered.status()).toBe(201);
  await expect(page).toHaveURL(/\/login$/);
  await expect(
    page.getByRole('status').filter({
      hasText: 'Compte créé. Vous pouvez maintenant vous connecter.',
    }),
  ).toBeVisible();

  await expect(
    page.getByRole('status').filter({
      hasText: 'Étape 2 sur 3 — Connexion',
    }),
  ).toBeVisible();
  const userId = await withE2eDatabase(async () => {
    const user = await User.findOne({ emailCanonical: identity.email });
    expect(user).not.toBeNull();
    expect(await AuthIdentity.countDocuments({ user: user._id })).toBe(1);
    expect(await LegalAcceptance.countDocuments({
      user: user._id, source: LEGAL_ACCEPTANCE_SOURCE.COMMERCIAL_INVITATION_REGISTRATION,
    })).toBe(1);
    expect(await WorkspaceMember.countDocuments({ user: user._id })).toBe(0);
    expect(await Workspace.countDocuments({ createdBy: user._id })).toBe(0);
    const invitation = await CommercialInvitation.findById(context.invitationId);
    expect(invitation.status).toBe('pending');
    expect(invitation.workspace).toBeNull();
    expect(invitation.subscription).toBeNull();
    return user._id.toString();
  });

  const accessToken = await loginCommercialRecipient(page, identity);
  await acceptCommercialInvitationThroughUi(page);

  const workspaceId = await withE2eDatabase(async () => {
    const invitation = await CommercialInvitation.findById(context.invitationId);
    expect(invitation.status).toBe('accepted');
    expect(invitation.acceptedBy.toString()).toBe(userId);
    const workspace = await Workspace.findById(invitation.workspace);
    expect(workspace.name).toBe(context.workspaceName);
    const member = await WorkspaceMember.findOne({ workspace: workspace._id, user: userId });
    expect(member.status).toBe('active');
    const role = await Role.findById(member.role);
    expect(role.key).toBe('owner');
    expect(role.workspace.toString()).toBe(workspace._id.toString());
    const subscription = await Subscription.findById(invitation.subscription);
    expect(subscription.plan.toString()).toBe(context.planId);
    expect(subscription.workspace.toString()).toBe(workspace._id.toString());
    expect(subscription.kind).toBe('commercial');
    expect(subscription.status).toBe('active');
    expect(subscription.termType).toBe('open_ended');
    expect(await WorkspaceMember.countDocuments({ workspace: workspace._id })).toBe(1);
    return workspace._id.toString();
  });
  const headers = bearer(accessToken);
  const overview = await page.request.get('/api/workspaces/' + workspaceId + '/subscription', { headers });
  expect(overview.status()).toBe(200);
  const entitlement = (await overview.json()).data.subscription.effectiveEntitlement;
  expect(entitlement.plan.id).toBe(context.planId);
  expect(entitlement.features).toEqual(expect.arrayContaining(['team_management', 'supplier_catalog_import']));
  expect(entitlement.limits.members).toBe(3);
  expect(entitlement.limits).toMatchObject({
    members: 3,
    storage_bytes: 100 * 1024 * 1024,
    file_uploads_monthly: 10,
    technical_sheets: 10,
    technical_sheet_exports_monthly: 10,
  });

  const capacityResponse = await page.request.get(
    '/api/workspaces/' + workspaceId + '/technical-sheets/capacity',
    { headers },
  );

  expect(capacityResponse.status()).toBe(200);

  const capacity = (await capacityResponse.json()).data.capacity;

  expect(capacity).toMatchObject({
    metricKey: 'technical_sheets',
    current: 0,
    limit: 10,
    unlimited: false,
    remaining: 10,
  });

  const phaseUrl = '/api/workspaces/' + workspaceId + '/process-phase-titles';
  const phases = await page.request.get(phaseUrl, { headers });
  expect(phases.status()).toBe(200);
  const initial = (await phases.json()).data.phases;
  expect(initial.map(({ title }) => title).sort()).toEqual([
    'Préparation du poste', 'Préparations initiales', 'Cuisson',
    'Assemblage', 'Présentation / dressage',
  ].sort());
  const again = await page.request.get(phaseUrl, { headers });
  expect(again.status()).toBe(200);
  expect((await again.json()).data.phases).toEqual(initial);

  const replay = await page.request.post('/api/commercial-invitations/accept', {
    headers, data: { token },
  });
  expect(replay.status()).toBe(404);
  const registerReplay = await page.request.post('/api/commercial-invitations/register', {
    data: { ...registration(identity), token },
  });
  expect(registerReplay.status()).toBe(404);
  await withE2eDatabase(async () => {
    expect(await Workspace.countDocuments({ createdBy: userId })).toBe(1);
    expect(await WorkspaceMember.countDocuments({ user: userId })).toBe(1);
  });

  const outsider = await provisionDossierOwnerWorkspace();
  const outsiderToken = await loginWithIdentity(page, outsider.identity);
  for (const url of [phaseUrl, '/api/workspaces/' + workspaceId + '/subscription']) {
    expect((await page.request.get(url, { headers: bearer(outsiderToken) })).status()).toBe(403);
  }
});
