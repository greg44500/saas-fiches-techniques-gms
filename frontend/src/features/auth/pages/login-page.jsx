import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';

import { FormField } from '@/components/forms/form-field';
import { PasswordField } from '@/components/forms/password-field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useGetRegistrationPolicyQuery, useLoginMutation } from '@/features/auth/api/auth-api';
import { resolveAuthenticatedDestination } from '@/features/auth/lib/authenticated-destination';
import { loginSchema } from '@/features/auth/validation/auth-schemas';
import { CommercialInvitationProgress } from '@/features/commercial-invitation/components/commercial-invitation-progress';
import {
  getCommercialInvitationTokenFromLocation,
  isCommercialInvitationAuthDestination,
} from '@/features/commercial-invitation/lib/commercial-invitation';
import { useLazyGetCurrentPlatformContextQuery } from '@/features/platform/api/platform-current-context-api';

function getRequestedDestination(location, platformAccess) {
  return resolveAuthenticatedDestination({
    destination: location.state?.from,
    platformAccess,
  });
}

function getLoginStatusMessage(location) {
  if (location.state?.registrationSuccess) {
    return 'Compte créé. Vous pouvez maintenant vous connecter.';
  }

  if (location.state?.resetPasswordSuccess) {
    return 'Mot de passe réinitialisé. Vous pouvez maintenant vous connecter.';
  }

  if (location.state?.passwordChanged) {
    return 'Mot de passe modifié. Reconnectez-vous avec votre nouveau mot de passe.';
  }

  if (location.state?.sessionsRevoked) {
    return 'Toutes vos sessions ont été révoquées. Reconnectez-vous pour continuer.';
  }

  if (location.state?.platformInvitationAccepted) {
    return 'Invitation acceptée. Votre compte est créé. Connectez-vous pour accéder à la Plateforme.';
  }

  if (location.state?.workspaceInvitationAccepted) {
    return 'Invitation acceptée. Votre compte est créé. Connectez-vous pour accéder au workspace.';
  }

  return null;
}

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const statusMessage = getLoginStatusMessage(location);
  const commercialInvitationToken = getCommercialInvitationTokenFromLocation();
  const { data: publicRegistrationEnabled, isError: registrationPolicyError } = useGetRegistrationPolicyQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const [login, { isLoading }] = useLoginMutation();
  const [getPlatformContext] = useLazyGetCurrentPlatformContextQuery();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    try {
      await login(values).unwrap();
    } catch {
      setError('root.credentials', {
        type: 'server',
        message: 'Email ou mot de passe incorrect.',
      });
      return;
    }

    // Pour D-020 uniquement, GuestGuard possède la navigation après login.
    // Éviter qu'une deuxième navigation concurrence le retour vers l'offre.
    if (isCommercialInvitationAuthDestination(location)) return;

    let platformAccess = null;

    try {
      platformAccess = await getPlatformContext().unwrap();
    } catch {
      // Une indisponibilité du contexte Platform ne doit jamais transformer une
      // authentification réussie en faux échec de credentials. Le fallback
      // Workspace reste alors fail-closed.
    }

    navigate(getRequestedDestination(location, platformAccess), {
      replace: true,
    });
  };

  return (
    <div className="space-y-6">
      {commercialInvitationToken && (
        <CommercialInvitationProgress currentStep={2} />
      )}

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Connexion</h1>
        <p className="text-sm text-muted-foreground">
          {commercialInvitationToken
            ? 'Connectez-vous avec le compte correspondant à l’adresse ayant reçu l’invitation.'
            : 'Accédez à votre espace SaaS Core.'}
        </p>
      </div>

      {statusMessage && (
        <p className="rounded-md border border-success/30 bg-success/10 p-3 text-sm" role="status">
          {statusMessage}
        </p>
      )}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField id="email" label="Email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register('email')}
          />
        </FormField>

        <FormField id="password" label="Mot de passe" error={errors.password?.message}>
          <PasswordField
            id="password"
            autoComplete="current-password"
            {...register('password')}
          />
        </FormField>

        <div className="text-right">
          <Link className="text-sm font-medium text-primary hover:underline" to="/forgot-password">
            Mot de passe oublié ?
          </Link>
        </div>

        {errors.root?.credentials && (
          <p className="text-sm text-destructive" role="alert">{errors.root.credentials.message}</p>
        )}

        <Button className="w-full" type="submit" disabled={isLoading}>
          {isLoading ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>

      {(commercialInvitationToken || (!registrationPolicyError && publicRegistrationEnabled === true)) ? (
        <p className="text-center text-sm text-muted-foreground">
          Pas encore de compte ?{' '}
          <Link
            className="font-medium text-primary hover:underline"
            state={commercialInvitationToken ? location.state : undefined}
            to="/register"
          >
            Créer un compte
          </Link>
        </p>
      ) : publicRegistrationEnabled === false ? (
        <p className="text-center text-sm text-muted-foreground">
          La création de compte est actuellement réservée aux personnes invitées.
        </p>
      ) : null}
    </div>
  );
}

export { LoginPage, getLoginStatusMessage, getRequestedDestination };
