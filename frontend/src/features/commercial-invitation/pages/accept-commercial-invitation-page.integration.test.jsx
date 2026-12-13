import { act, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ baseQuery: vi.fn() }));

// Seul le transport est simulé : store, listener de purge, RTK Query,
// restauration de session et page restent les implémentations réelles.
vi.mock('@/services/api/base-query', () => ({
  baseQueryWithReauth: mocks.baseQuery,
}));

import { SessionBootstrap } from '@/features/auth/components/session-bootstrap';
import {
  clearCommercialInvitationTokenInMemory,
  getCommercialInvitationTokenFromLocation,
  setCommercialInvitationTokenInMemory,
} from '@/features/commercial-invitation/lib/commercial-invitation';
import { AcceptCommercialInvitationPage } from '@/features/commercial-invitation/pages/accept-commercial-invitation-page';
import { baseApi } from '@/services/api/base-api';
import { createAppStore } from '@/store/store';

const TOKEN = 'a'.repeat(64);
const invitation = {
  workspaceName: 'Beta Workspace',
  expiresAt: '2026-09-15T12:00:00.000Z',
  offer: {
    planName: 'Découverte privée',
    currency: 'EUR',
    billingInterval: 'none',
    priceExclTaxMinor: 0,
    trialEnabled: false,
    trialDurationDays: null,
    features: ['file_upload'],
    limits: { members: 3 },
  },
};

describe('AcceptCommercialInvitationPage — restauration initiale de session', () => {
  beforeEach(() => {
    mocks.baseQuery.mockReset();
    clearCommercialInvitationTokenInMemory();
    setCommercialInvitationTokenInMemory(TOKEN);
    window.history.replaceState({}, '', '/');
  });

  afterEach(() => {
    clearCommercialInvitationTokenInMemory();
  });

  it.each([
    {
      status: 'unauthenticated',
      refreshResult: { error: { status: 401, data: {} } },
      authenticated: false,
    },
    {
      status: 'authenticated',
      refreshResult: { data: { data: { accessToken: 'test-access-token' } } },
      authenticated: true,
    },
  ])('attend la résolution $status avant de prévisualiser', async ({
    status, refreshResult, authenticated,
  }) => {
    let finishRefresh;
    const pendingRefresh = new Promise((resolve) => {
      finishRefresh = resolve;
    });
    const previewAuthStatuses = [];
    const requestedPaths = () => mocks.baseQuery.mock.calls.map(([args]) => args.url);

    mocks.baseQuery.mockImplementation((args, api) => {
      switch (args.url) {
        case '/auth/refresh':
          return pendingRefresh;
        case '/commercial-invitations/preview':
          previewAuthStatuses.push(api.getState().auth.authStatus);
          expect(args.body).toEqual({ token: TOKEN });
          return Promise.resolve({ data: { data: { invitation } } });
        case '/commercial-invitations/recipient':
          expect(args.body).toEqual({ token: TOKEN });
          return Promise.resolve({ data: { data: { matchesRecipient: true } } });
        default:
          throw new Error('Requête imprévue : ' + args.url);
      }
    });

    const store = createAppStore();
    const { unmount } = render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/commercial-invitations/accept']}>
          <SessionBootstrap>
            <AcceptCommercialInvitationPage />
          </SessionBootstrap>
        </MemoryRouter>
      </Provider>,
    );

    try {
      // La réponse refresh est retenue par une promesse contrôlée, sans timer.
      await waitFor(() => expect(requestedPaths()).toContain('/auth/refresh'));
      expect(store.getState().auth.authStatus).toBe('checking');
      expect(requestedPaths()).toEqual(['/auth/refresh']);
      expect(screen.getByRole('status')).toHaveTextContent('Chargement…');

      // Un 401 passe réellement par sessionTerminated et resetApiState.
      await act(async () => {
        finishRefresh(refreshResult);
      });
      expect(await screen.findByRole('heading', {
        name: 'Votre accès privé est prêt à être activé',
      })).toBeInTheDocument();
      expect(store.getState().auth.authStatus).toBe(status);
      expect(previewAuthStatuses).toEqual([status]);
      expect(requestedPaths()).toEqual([
        '/auth/refresh',
        '/commercial-invitations/preview',
        ...(authenticated ? ['/commercial-invitations/recipient'] : []),
      ]);

      if (authenticated) {
        expect(screen.getByRole('button', {
          name: 'Accepter et créer mon espace',
        })).toBeInTheDocument();
      } else {
        expect(screen.getByRole('link', { name: 'Créer mon compte' }))
          .toBeInTheDocument();
        expect(screen.queryByRole('button', {
          name: 'Accepter et créer mon espace',
        })).not.toBeInTheDocument();
      }
      expect(getCommercialInvitationTokenFromLocation()).toBe(TOKEN);
      expect(window.location.hash).toBe('');
    } finally {
      // Libérer aussi le transport si une assertion échoue avant le refresh.
      await act(async () => {
        finishRefresh(refreshResult);
      });
      unmount();
      store.dispatch(baseApi.util.resetApiState());
    }
  });
});
