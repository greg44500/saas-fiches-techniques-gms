import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router';

const mocks = vi.hoisted(() => ({
  login: vi.fn(),
  getPlatformContext: vi.fn(),
  registrationPolicy: vi.fn(),
}));

vi.mock('@/features/auth/api/auth-api', () => ({
  useGetRegistrationPolicyQuery: () => mocks.registrationPolicy(),
  useLoginMutation: () => [mocks.login, { isLoading: false }],
}));

vi.mock('@/features/platform/api/platform-current-context-api', () => ({
  useLazyGetCurrentPlatformContextQuery: () => [mocks.getPlatformContext],
  useGetCurrentPlatformContextQuery: () => ({
    data: undefined, isLoading: true, isFetching: true,
  }),
}));

import {
  clearCommercialInvitationTokenInMemory,
  setCommercialInvitationTokenInMemory,
} from '@/features/commercial-invitation/lib/commercial-invitation';
import { LoginPage } from '@/features/auth/pages/login-page';
import { GuestGuard } from '@/features/auth/components/auth-guard';
import { authSlice, sessionAuthenticated } from '@/features/auth/store/auth-slice';

const TOKEN = 'a'.repeat(64);

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <LoginPage />
    </MemoryRouter>,
  );
}

describe('LoginPage commercial invitation progress', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.registrationPolicy.mockReturnValue({ data: true });
    clearCommercialInvitationTokenInMemory();
  });

  it('affiche l’étape 2 pendant la connexion issue d’une invitation', () => {
    setCommercialInvitationTokenInMemory(TOKEN);
    renderLogin();

    expect(
      screen.getByRole('navigation', { name: 'Activation de votre accès privé' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Étape 2 sur 3 — Connexion')).toBeInTheDocument();
    expect(screen.getByText(
      'Connectez-vous avec le compte correspondant à l’adresse ayant reçu l’invitation.',
    )).toBeInTheDocument();
  });

  it.each([true, false])('revient à D-020 après login sans attendre Platform (inscription préalable : %s)', async (registrationSuccess) => {
    setCommercialInvitationTokenInMemory(TOKEN);
    const store = configureStore({
      reducer: { auth: authSlice.reducer },
      preloadedState: {
        auth: { accessToken: null, authStatus: 'unauthenticated' },
      },
    });
    mocks.login.mockReturnValue({
      unwrap: async () => {
        store.dispatch(sessionAuthenticated({ accessToken: 'test-access-token' }));
      },
    });
    const user = userEvent.setup();

    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[{
          pathname: '/login',
          state: {
            registrationSuccess,
            from: { pathname: '/commercial-invitations/accept' },
          },
        }]}>
          <Routes>
            <Route element={<GuestGuard />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>
            <Route path="/commercial-invitations/accept" element={<h1>Offre commerciale</h1>} />
            <Route path="/workspaces" element={<h1>Workspace cible</h1>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    );

    await user.type(screen.getByLabelText('Email'), 'invited@example.test');
    await user.type(screen.getByLabelText('Mot de passe', { exact: true }), 'test-password');
    await user.click(screen.getByRole('button', { name: 'Se connecter' }));

    expect(await screen.findByRole('heading', { name: 'Offre commerciale' })).toBeInTheDocument();
    expect(mocks.login).toHaveBeenCalledTimes(1);
    expect(mocks.getPlatformContext).not.toHaveBeenCalled();
    expect(screen.queryByRole('heading', { name: 'Workspace cible' })).not.toBeInTheDocument();
  });

  it('ne pollue pas la connexion standard avec le stepper commercial', () => {
    renderLogin();

    expect(
      screen.queryByRole('navigation', { name: 'Activation de votre accès privé' }),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Accédez à votre espace SaaS Core.')).toBeInTheDocument();
  });
});

describe('LoginPage inscription publique', () => {
  beforeEach(() => {
    clearCommercialInvitationTokenInMemory();
    mocks.registrationPolicy.mockReturnValue({ data: false });
  });

  it('masque la création de compte hors invitation si désactivée', () => {
    renderLogin();
    expect(screen.queryByRole('link', { name: 'Créer un compte' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Mot de passe oublié ?' })).toBeInTheDocument();
  });

  it('conserve le lien dans le parcours commercial invité', () => {
    setCommercialInvitationTokenInMemory(TOKEN);
    renderLogin();
    expect(screen.getByRole('link', { name: 'Créer un compte' })).toBeInTheDocument();
  });
});
