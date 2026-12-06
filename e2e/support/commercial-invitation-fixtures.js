import { randomUUID } from 'node:crypto';

import { registerUser } from '../../backend/modules/auth/services/registerUser.service.js';
import {
  createCommercialInvitation,
} from '../../backend/modules/commercialInvitation/commercialInvitation.service.js';
import { createPlan } from '../../backend/modules/plan/plan.service.js';
import { User } from '../../backend/modules/users/user.model.js';
import { withE2eDatabase } from './dossier-fixtures.js';
import { E2E_PASSWORD } from './auth.js';
import { E2E_FOUNDER } from './environment.js';

/**
 * Crée une offre privée et une invitation D-020 réelles dans la base E2E.
 * Le bénéficiaire peut être un nouveau compte ou un compte existant sans
 * Workspace. Le service métier reste la seule source du token.
 *
 * Le token brut reste en mémoire dans le processus Playwright ; seuls son
 * hash et le snapshot de l'offre sont persistés par le service existant.
 */
async function provisionCommercialInvitation({ existingRecipient = false, now = new Date() } = {}) {
  return withE2eDatabase(async () => {
    const suffix = randomUUID().replaceAll('-', '').slice(0, 12);
    const identity = {
      firstName: 'Beneficiaire',
      lastName: 'E2E',
      email: 'beneficiaire.d020.' + suffix + '@example.test',
      password: E2E_PASSWORD,
    };
    if (existingRecipient) await registerUser(identity);

    const founder = await User.findOne({
      emailCanonical: E2E_FOUNDER.email,
    });

    if (!founder) {
      throw new Error('Fondateur E2E absent : exécuter test:prepare');
    }

    const plan = await createPlan({
      planData: {
        name: 'Accès privé E2E ' + suffix,
        description: 'Plan synthétique réservé aux tests commerciaux.',
        status: 'active',
        isPublic: false,
        systemRole: null,
        trialEnabled: false,
        trialDurationDays: null,
        currency: 'EUR',
        priceMonthlyExclTaxMinor: 0,
        priceYearlyExclTaxMinor: 0,
        features: [
          'team_management',
          'supplier_catalog_import',
        ],
        limits: {
          members: 3,
          storage_bytes: 100 * 1024 * 1024,
          file_uploads_monthly: 10,
          technical_sheets: 10,
          technical_sheet_exports_monthly: 10,
        },
      },
      actorId: founder._id,
    });

    const workspaceName = 'Workspace privé D-020 ' + suffix;
    const { invitation, token } = await createCommercialInvitation({
      email: identity.email,
      planId: plan._id,
      workspaceName,
      billingInterval: 'none',
      reason: 'Validation non-régression PRE-BETA-002',
      actorId: founder._id,
      now,
    });

    return {
      identity,
      invitationId: invitation._id.toString(),
      planId: plan._id.toString(),
      token,
      workspaceName,
    };
  });
}

const provisionExistingRecipientCommercialInvitation = () =>
  provisionCommercialInvitation({ existingRecipient: true });

export { provisionCommercialInvitation, provisionExistingRecipientCommercialInvitation };
