import {
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { TooltipProvider } from '@/components/ui/tooltip';

const mocks = vi.hoisted(() => ({
  deleteMutation: vi.fn(),
  navigate: vi.fn(),
  previewProps: null,
  startDraftMutation: vi.fn(),
  workspaceContext: vi.fn(),
  rangeOptionsArgs: vi.fn(),
}));

vi.mock('react-router', async () => {
  const actual =
    await vi.importActual(
      'react-router',
    );

  return {
    ...actual,
    useNavigate: () =>
      mocks.navigate,
    useParams: () => ({
      dossierId: 'dossier-1',
    }),
  };
});

vi.mock('@/components/shared/toast-provider', () => ({
  useToast: () => ({
    toast: vi.fn(),
  }),
}));

vi.mock('@/features/dossiers/api/dossiers-api', () => ({
  useGetDossierByIdQuery: () => ({
    data: {
      id: 'dossier-1',
      status: 'ACTIVE',
      technicalSheetSettings: {
        defaultTargetMarginBasisPoints:
          5000,
      },
    },
    isError: false,
    isLoading: false,
    refetch: vi.fn(),
  }),
}));

vi.mock('@/features/technical-sheets/api/technical-sheets-api', () => ({
  useListTechnicalSheetRangeOptionsQuery: (args) => {
    mocks.rangeOptionsArgs(args);
    return {
      data: [
        { id: 'range-one', name: 'Snacking', status: 'ACTIVE' },
        { id: 'range-two', name: 'Traiteur', status: 'ARCHIVED' },
      ],
      isError: false,
      isLoading: false,
    };
  },
  useDeleteTechnicalSheetMutation: () => [
    mocks.deleteMutation,
    { isLoading: false },
  ],
  useGetDossierTechnicalSheetSettingsQuery: () => ({
    data: {
      defaultTargetMarginBasisPoints:
        5000,
    },
  }),
  useGetTechnicalSheetCapacityQuery: () => ({
    data: {
      current: 3,
      limit: 10,
      unlimited: false,
    },
  }),
  useGetTechnicalSheetMetadataQuery: () => ({
    data: {
      statusDefinitions: [
        {
          value: 'ACTIVE',
          label: 'Active',
          tone: 'success',
        },
      ],
    },
  }),
  useStartTechnicalSheetDraftMutation: () => [
    mocks.startDraftMutation,
  ],
  useListTechnicalSheetsQuery: () => ({
    data: {
      sheets: [
        {
          id: 'sheet-draft',
          name: 'Boeuf Bourguignon',
          status: 'ACTIVE',
          currentValidatedStateId: null,
          hasDraft: true,
          revision: 2,
          updatedAt:
            '2026-10-07T06:00:00.000Z',
        },
        {
          id: 'sheet-validated',
          name: 'Tartine auvergnate',
          status: 'ACTIVE',
          currentValidatedStateId:
            'validation-1',
          hasDraft: false,
          revision: 5,
          updatedAt:
            '2026-10-07T06:00:00.000Z',
        },
        {
          id: 'sheet-review',
          name: 'Tatin',
          status: 'ACTIVE',
          currentValidatedStateId:
            'validation-2',
          hasDraft: true,
          revision: 7,
          updatedAt:
            '2026-10-07T06:00:00.000Z',
        },
      ],
      pagination: {
        page: 1,
        limit: 10,
        total: 3,
        totalPages: 1,
      },
    },
    isError: false,
    isFetching: false,
    isLoading: false,
    refetch: vi.fn(),
  }),
}));

vi.mock('@/features/technical-sheets/components/technical-sheet-create-dialog', () => ({
  TechnicalSheetCreateDialog: () =>
    null,
}));

vi.mock('@/features/technical-sheets/components/technical-sheet-preview-dialog', () => ({
  TechnicalSheetPreviewDialog: (
    props,
  ) => {
    mocks.previewProps = props;
    return props.open
      ? (
        <div role="dialog">
          Prévisualisation
        </div>
      )
      : null;
  },
}));

vi.mock('@/features/workspace/components/workspace-context', () => ({
  useWorkspaceContext:
    mocks.workspaceContext,
}));

import {
  TECHNICAL_SHEET_FEATURE,
} from '@/features/technical-sheets/constants/technical-sheet-features';
import {
  TECHNICAL_SHEET_PERMISSION,
} from '@/features/technical-sheets/constants/technical-sheet-permissions';
import {
  TechnicalSheetsPage,
} from '@/features/technical-sheets/pages/technical-sheets-page';

function renderPage() {
  return render(
    <TooltipProvider>
      <TechnicalSheetsPage />
    </TooltipProvider>,
  );
}

describe('TechnicalSheetsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.previewProps = null;
    mocks.deleteMutation.mockReturnValue({
      unwrap: vi.fn().mockResolvedValue({}),
    });
    mocks.startDraftMutation
      .mockReturnValue({
        unwrap: vi.fn()
          .mockResolvedValue({}),
      });

    mocks.workspaceContext.mockReturnValue({
      can: (permission) => [
        TECHNICAL_SHEET_PERMISSION.READ,
        TECHNICAL_SHEET_PERMISSION.CREATE,
        TECHNICAL_SHEET_PERMISSION.UPDATE,
        TECHNICAL_SHEET_PERMISSION.DELETE,
      ].includes(permission),
      hasFeature: (feature) =>
        feature
        === TECHNICAL_SHEET_FEATURE.EXPORT,
      workspace: {
        id: 'workspace-1',
      },
    });
  });

  it('affiche Brouillon, Validée et En révision sans sous-titre ambigu', () => {
    renderPage();

    expect(
      screen.getByText(
        'Brouillon',
        { exact: true },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Validée',
        { exact: true },
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'En révision',
        { exact: true },
      ),
    ).toBeInTheDocument();

    expect(
      screen.queryByText(
        'Un état validé est disponible',
      ),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(
        'Aucun état validé',
      ),
    ).not.toBeInTheDocument();
  });

  it('conserve filtres, entête sticky et pagination hors des lignes défilantes', () => {
    renderPage();

    const lines = screen.getByRole('region', { name: 'Lignes des Fiches techniques' });
    expect(lines).toHaveAttribute('tabindex', '0');
    expect(lines).toHaveClass('overflow-auto');
    expect(within(lines).getByRole('columnheader', { name: 'Fiche technique' })
      .closest('thead')).toHaveClass('sticky', 'top-0');
    expect(screen.getByRole('textbox', { name: 'Rechercher une Fiche technique' }))
      .toBeInTheDocument();
  });

  it('regroupe la recherche et le filtre des Gammes sans raccourci de gestion', async () => {
    const user = userEvent.setup();
    renderPage();

    expect(screen.queryByRole('textbox', {
      name: 'Rechercher une gamme pour le filtre',
    })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', {
      name: 'Gérer les gammes',
    })).not.toBeInTheDocument();
    expect(mocks.rangeOptionsArgs).toHaveBeenCalledWith({
      workspaceId: 'workspace-1',
      includeArchived: true,
    });

    const search = screen.getByRole('textbox', {
      name: 'Rechercher une Fiche technique',
    });
    const filter = screen.getByRole('combobox', {
      name: 'Filtrer les Fiches par gamme',
    });
    const toolbar = search.parentElement.parentElement;
    expect(toolbar).toHaveClass('sm:flex-row');
    expect(toolbar).toContainElement(filter);

    // Le clic sur le popup positionné est couvert dans Chromium (M-004 Gammes).
    // Ici, vérifier le vrai Select et le parcours clavier indépendamment
    // de la géométrie simulée par jsdom.
    await user.click(search);
    await user.tab();
    expect(filter).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(await screen.findByRole('option', {
      name: 'Snacking',
    })).toBeInTheDocument();
    const archived = screen.getByRole('option', {
      name: 'Traiteur (archivée)',
    });
    expect(archived).toBeInTheDocument();
    expect(filter).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{End}');
    await waitFor(() => expect(archived).toHaveFocus());
    await user.keyboard('{Enter}');
    await waitFor(() => {
      expect(filter).toHaveAttribute('aria-expanded', 'false');
      expect(filter).toHaveTextContent('Traiteur (archivée)');
    });
  });

  it('ordonne les actions Modifier, Prévisualiser, Optimiser, Supprimer', async () => {
    const user = userEvent.setup();
    mocks.workspaceContext.mockReturnValue({
      can: () => true,
      hasFeature: (feature) => feature === TECHNICAL_SHEET_FEATURE.OPTIMIZER,
      workspace: { id: 'workspace-1' },
    });
    renderPage();

    await user.click(screen.getByRole('button', {
      name: 'Actions de Tartine auvergnate',
    }));
    const group = screen.getByRole('group', { name: 'Actions de Tartine auvergnate' });
    const labels = within(group).getAllByRole('button').map((button) => button.textContent.trim());
    expect(labels).toEqual(['Modifier', 'Changer de gamme', 'Prévisualiser', 'Optimiser', 'Supprimer']);
  });

  it('regroupe Prévisualiser, Modifier et Supprimer sans proposer d’exports', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: 'Actions de Boeuf Bourguignon' }));
    expect(screen.getByRole('button', { name: 'Modifier' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Prévisualiser' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Supprimer' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Exporter/ })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Actions de Tartine auvergnate' }));
    expect(screen.getByRole('button', { name: 'Prévisualiser' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Supprimer' })).toHaveClass('text-destructive');
    expect(screen.queryByRole('button', { name: /Exporter/ })).not.toBeInTheDocument();
  });

  it('masque Supprimer sans permission dédiée et conserve les actions de lecture', async () => {
    const user = userEvent.setup();
    mocks.workspaceContext.mockReturnValue({
      can: (permission) => permission === TECHNICAL_SHEET_PERMISSION.READ,
      hasFeature: () => false,
      workspace: { id: 'workspace-1' },
    });
    renderPage();
    await user.click(screen.getByRole('button', { name: 'Actions de Tartine auvergnate' }));
    expect(screen.getByRole('button', { name: 'Prévisualiser' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Supprimer' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Exporter/ })).not.toBeInTheDocument();
  });

  it('demande confirmation et transmet la révision de la fiche avant suppression', async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole('button', { name: 'Actions de Tartine auvergnate' }));
    await user.click(screen.getByRole('button', { name: 'Supprimer' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(mocks.deleteMutation).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Mettre dans la Corbeille' }));
    expect(mocks.deleteMutation).toHaveBeenCalledWith({
      workspaceId: 'workspace-1',
      dossierId: 'dossier-1',
      technicalSheetId: 'sheet-validated',
      expectedRevision: 5,
    });
  });

  it('ouvre la prévisualisation validée sans quitter la liste', async () => {
    const user = userEvent.setup();

    renderPage();

    await user.click(screen.getByRole('button', { name: 'Actions de Tartine auvergnate' }));
    await user.click(screen.getByRole('button', { name: 'Prévisualiser' }));

    expect(
      screen.getByRole('dialog'),
    ).toBeInTheDocument();
    expect(
      mocks.navigate,
    ).not.toHaveBeenCalled();
    expect(
      mocks.previewProps.sheet.id,
    ).toBe('sheet-validated');
    expect(
      mocks.previewProps.sheet
        .currentValidatedStateId,
    ).toBe('validation-1');
  });

  it('crée un brouillon depuis la version officielle avant d’ouvrir une Fiche validée', async () => {
    const user = userEvent.setup();

    renderPage();

    await user.click(screen.getByRole('button', { name: 'Actions de Tartine auvergnate' }));
    await user.click(screen.getByRole('button', { name: 'Modifier' }));

    expect(
      mocks.startDraftMutation,
    ).toHaveBeenCalledWith({
      workspaceId:
        'workspace-1',
      dossierId:
        'dossier-1',
      technicalSheetId:
        'sheet-validated',
      expectedSheetRevision: 5,
    });
    expect(
      mocks.navigate,
    ).toHaveBeenCalledWith(
      '/workspaces/workspace-1/dossiers/dossier-1/technical-sheets/sheet-validated',
    );
  });

  it('ouvre directement un brouillon existant avec le bouton crayon', async () => {
    const user = userEvent.setup();

    renderPage();

    await user.click(screen.getByRole('button', { name: 'Actions de Boeuf Bourguignon' }));
    await user.click(screen.getByRole('button', { name: 'Modifier' }));

    expect(
      mocks.navigate,
    ).toHaveBeenCalledWith(
      '/workspaces/workspace-1/dossiers/dossier-1/technical-sheets/sheet-draft',
    );
  });
});
