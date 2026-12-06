import {
  expect,
  test,
} from '@playwright/test';

import {
  loginWithIdentity,
} from '../support/auth.js';
import {
  provisionGlobalPriceTechnicalSheetWorkspace,
  provisionTechnicalSheetWorkspace,
  replaceDossierNegotiatedPrice,
  setWorkspaceIndicativePriceForE2e,
} from '../support/technical-sheet-fixtures.js';
import {
  expectVisibleToast,
} from '../support/toast.js';

async function createTechnicalSheet(page, {
  name,
  technicalSheetsUrl,
}) {
  await page.goto(technicalSheetsUrl);

  await expect(
    page.getByRole('heading', {
      name: 'Fiches techniques',
    }),
  ).toBeVisible();

  const createButton =
    page.getByRole('button', {
      name: 'Créer',
      exact: true,
    });

  await expect(createButton).toBeEnabled();
  await createButton.click();

  const dialog =
    page.getByRole('dialog');

  await dialog
    .getByLabel('Nom')
    .fill(name);
  await dialog
    .getByLabel('Quantité produite')
    .fill('10');
  await expect(
    dialog.getByRole('combobox', {
      name: 'Unité de production',
    }),
  ).toHaveText('Pièce');
  await expect(
    dialog.getByLabel('Portions / pièce'),
  ).toHaveValue('1');
  await expect(
    dialog.getByRole('combobox', {
      name: 'Base de vente',
    }),
  ).toHaveText('Pièce');
  await expect(
    dialog.getByRole('button', {
      name: '5,5 %',
    }),
  ).toHaveAttribute('aria-pressed', 'true');
  await dialog
    .getByRole('button', {
      name: '10 %',
    })
    .click();
  await dialog
    .getByRole('button', {
      name: 'Créer',
      exact: true,
    })
    .click();

  await expect(
    page.getByRole('heading', {
      name,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: '10 %',
    }),
  ).toHaveAttribute('aria-pressed', 'true');

  return {
    detailUrl:
      new URL(page.url()).pathname,
  };
}

async function composeTechnicalSheet(page, {
  productReferenceName,
}) {
  const productSearch =
    page.getByRole('combobox', {
      name: 'Ajouter un produit aux Ingrédients',
    });

  await productSearch.fill(
    productReferenceName,
  );

  const result =
    page.getByRole('option')
      .filter({
        hasText:
          productReferenceName,
      })
      .first();

  await expect(result).toBeVisible();
  await result.click();

  const persistedQuantityResponse = page.waitForResponse((response) => {
    const request = response.request();
    const pathname = new URL(response.url()).pathname;

    if (
      request.method() !== 'PUT'
      || !pathname.includes('/technical-sheets/')
      || !pathname.endsWith('/draft')
    ) {
      return false;
    }

    try {
      const payload = request.postDataJSON();

      return Array.isArray(payload?.lines)
        && payload.lines.some((line) => line.netQuantity === '2');
    } catch {
      return false;
    }
  });

  await page
    .getByLabel(
      'Quantité nette ligne 1',
    )
    .fill('2');

  const saveResponse = await persistedQuantityResponse;

  expect(saveResponse.ok()).toBeTruthy();

  const autosaveStatus = page.getByRole('status', {
    name: 'État d’enregistrement du brouillon',
  });

  await expect(autosaveStatus).toContainText('Enregistré');
}

async function expectTechnicalSheetCapacity(page, {
  dashboardUrl,
  expected,
  inDossiers,
  inTrash,
}) {
  await page.goto(dashboardUrl);

  const capacityRegion = page.getByRole('region', {
    name: 'Capacité des Fiches techniques',
  });

  await expect(capacityRegion).toBeVisible();
  await expect(
    capacityRegion.getByText(expected, { exact: true }),
  ).toBeVisible();

  if (Number.isInteger(inDossiers)) {
    const dossierMetric = capacityRegion.getByRole('link', {
      name: /Dans les Dossiers/,
    });
    await expect(
      dossierMetric.getByText(String(inDossiers), { exact: true }),
    ).toBeVisible();
  }

  if (Number.isInteger(inTrash)) {
    const trashMetric = capacityRegion.getByRole('link', {
      name: /Dans la Corbeille/,
    });
    await expect(
      trashMetric.getByText(String(inTrash), { exact: true }),
    ).toBeVisible();
  }

  return capacityRegion;
}

async function validateCurrentDraft(page, {
  comment = null,
}) {
  const validateButton = page.getByRole('button', {
    name: 'Valider la Fiche technique',
  });

  await expect(validateButton).toBeEnabled();
  await validateButton.click();

  const dialog = page.getByRole('dialog');

  await expect(
    dialog.getByRole('heading', {
      name: 'Valider la Fiche technique',
    }),
  ).toBeVisible();

  if (comment) {
    await dialog
      .getByLabel(
        'Commentaire de validation (facultatif)',
      )
      .fill(comment);
  }

  await dialog
    .getByRole('button', {
      name:
        comment
          ? 'Valider'
          : 'Valider sans commentaire',
      exact: true,
    })
    .click();

  await expectVisibleToast(
    page,
    'Fiche technique validée',
  );

  await expect(
    page.getByRole('button', {
      name: 'Modifier',
      exact: true,
    }),
  ).toBeVisible();

  await expect(
    page.getByRole('table', {
      name: 'Composition',
    }),
  ).toBeVisible();

  await expect(
    page.getByText(
      'État de travail',
      { exact: true },
    ),
  ).toHaveCount(0);
}

test('M-004 sélection souris de la base Portion et création persistée', async ({ page }) => {
  const context = await provisionTechnicalSheetWorkspace();
  await loginWithIdentity(page, context.identity);
  await page.goto(context.dossierATechnicalSheetsUrl);

  await expect(page.getByRole('heading', { name: 'Fiches techniques' })).toBeVisible();
  await page.getByRole('button', { name: 'Créer', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Créer une Fiche technique' });
  const saleBasis = dialog.getByRole('combobox', { name: 'Base de vente' });
  await dialog.getByLabel('Nom').fill('Fiche M004 Vente à la portion');
  await dialog.getByLabel('Quantité produite').fill('10');
  await dialog.getByLabel('Portions / pièce').fill('8');
  await expect(saleBasis).toHaveText('Pièce');

  await saleBasis.click();
  const portion = page.getByRole('option', { name: 'Portion', exact: true });
  await expect(portion).toBeVisible();
  await expect(saleBasis).toHaveAttribute('aria-expanded', 'true');
  await portion.click();
  await expect(saleBasis).toHaveAttribute('aria-expanded', 'false');
  await expect(saleBasis).toHaveText('Portion');
  await expect(dialog.getByLabel('Portions / pièce')).toHaveValue('8');
  await dialog.getByRole('button', { name: '10 %' }).click();

  const createdResponse = page.waitForResponse((response) =>
    response.request().method() === 'POST'
    && new URL(response.url()).pathname === '/api' + context.dossierATechnicalSheetsUrl);
  await dialog.getByRole('button', { name: 'Créer', exact: true }).click();

  const response = await createdResponse;
  expect(response.status()).toBe(201);
  expect(response.request().postDataJSON()).toMatchObject({
    productionQuantity: '10',
    productionUnit: 'UNIT',
    portionsPerProductionUnit: '8',
    saleBasis: 'PORTION',
    vatRateBasisPoints: 1000,
  });
  const result = await response.json();
  expect(result.data.sheet).toMatchObject({
    workspaceId: context.workspaceId,
    dossierId: context.dossierA.id,
    name: 'Fiche M004 Vente à la portion',
  });
  expect(result.data.draft).toMatchObject({
    productionQuantity: '10',
    productionUnit: 'UNIT',
    portionsPerProductionUnit: '8',
    saleBasis: 'PORTION',
    vatRateBasisPoints: 1000,
  });
  expect(String(result.data.draft.totalPortions)).toBe('80');
  await expect(page.getByRole('heading', { name: 'Fiche M004 Vente à la portion' })).toBeVisible();
  await expect(dialog).toHaveCount(0);
});

test('M-004 un Prix repère global valorise sans fournisseur puis le Prix Workspace devient prioritaire', async ({ page }) => {
  const context =
    await provisionGlobalPriceTechnicalSheetWorkspace();

  await loginWithIdentity(
    page,
    context.identity,
  );

  await createTechnicalSheet(page, {
    name:
      'Fiche M004 Prix repère global',
    technicalSheetsUrl:
      context.technicalSheetsUrl,
  });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await expect(
    page.getByRole('button', {
      name:
        'Prix unitaire hors taxe — Prix repère global',
    }),
  ).toBeVisible();

  await validateCurrentDraft(page, {
    comment:
      'Valorisation par Prix repère global',
  });

  await setWorkspaceIndicativePriceForE2e({
    workspaceId:
      context.workspaceId,
    productVariantId:
      context.productVariantId,
    sourceAmount:
      '3.1',
  });

  await createTechnicalSheet(page, {
    name:
      'Fiche M004 Prix Workspace prioritaire',
    technicalSheetsUrl:
      context.technicalSheetsUrl,
  });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await expect(
    page.getByRole('button', {
      name:
        'Prix unitaire hors taxe — Prix indicatif espace de travail',
    }),
  ).toBeVisible();

  await validateCurrentDraft(page, {
    comment:
      'Prix Workspace prioritaire sur le Prix repère global',
  });
});

test('M-004 une Référence Produit globale non favorite reste composable et valorisable', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace({
      favoriteProduct: false,
    });

  await loginWithIdentity(
    page,
    context.identity,
  );

  await createTechnicalSheet(page, {
    name:
      'Fiche M004 Produit global',
    technicalSheetsUrl:
      context.dossierATechnicalSheetsUrl,
  });

  await expect(
    page.getByRole('button', {
      name: 'Analyse',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: 'Infos dossier',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: 'Modifier',
    }),
  ).toBeVisible();

  await page.getByRole('button', {
    name: 'Analyse',
  }).click();
  await expect(
    page.getByRole('heading', {
      name: 'Analyse de gestion',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('tab', {
      name: 'Synthèse',
    }),
  ).toBeVisible();
  await page.getByRole('button', {
    name: 'Fermer',
  }).click();

  await expect(
    page.getByRole('button', {
      name: 'Tous',
      exact: true,
    }),
  ).toHaveAttribute('aria-pressed', 'true');

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await expect(
    page.getByText(
      context.productReferenceName,
      { exact: true },
    ).first(),
  ).toBeVisible();

  await validateCurrentDraft(page, {
    comment:
      'Référence globale non favorite',
  });
});


test('M-004 le mode Articles sélectionne le fournisseur et conserve la source tarifaire', async ({ page }) => {
  const context = await provisionTechnicalSheetWorkspace({ ambiguous: true });
  await loginWithIdentity(page, context.identity);
  await createTechnicalSheet(page, {
    name: 'Fiche M004 recherche Articles',
    technicalSheetsUrl: context.dossierATechnicalSheetsUrl,
  });

  const searchModes = page.getByRole('group', { name: 'Source des Produits' });
  await expect(searchModes.getByRole('button', { name: 'Tous', exact: true }))
    .toHaveAttribute('aria-pressed', 'true');
  await searchModes.getByRole('button', { name: 'Articles' }).click();
  await expect(searchModes.getByRole('button', { name: 'Articles' }))
    .toHaveAttribute('aria-pressed', 'true');

  const ingredientSearch = page.getByRole('combobox', {
    name: 'Ajouter un produit aux Ingrédients',
  });
  await ingredientSearch.fill(context.articleReference);
  const suggestion = page.getByRole('option')
    .filter({ hasText: context.articleReference })
    .first();
  await expect(suggestion).toContainText(context.productReferenceName);

  const savedResponse = page.waitForResponse((response) => {
    const url = new URL(response.url()).pathname;
    if (response.request().method() !== 'PUT' || !url.endsWith('/draft')) {
      return false;
    }
    const payload = response.request().postDataJSON();
    return payload?.lines?.some((line) =>
      line.productVariantId === context.productVariantId
      && line.selectedSupplierArticleId === context.articleId);
  });
  await suggestion.click();
  const response = await savedResponse;
  expect(response.ok()).toBeTruthy();
  expect((await response.json()).data.draft.lines[0].selectedSupplierArticleId)
    .toBe(context.articleId);

  await page.reload();
  const productButton = page.getByRole('button', {
    name: 'Modifier le produit ' + context.productReferenceName,
  });
  await expect(productButton).toBeVisible();
  await productButton.hover();
  await expect(page.getByText('Référence Produit : Validée'))
    .toBeVisible();
  await expect(page.getByText(/Référence modifiée le : \d{2}\/\d{2}\/\d{4}/))
    .toBeVisible();
  await expect(page.getByText(/Source du prix : (Tarif|Prix)/i))
    .toBeVisible();
  await expect(page.getByText(/Calcul du :/))
    .toHaveCount(0);
});

test('M-004 exporte une Fiche validée puis permet de masquer le KPI mensuel', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace({
      exportEnabled: true,
      exportLimit: 10,
    });

  await loginWithIdentity(
    page,
    context.identity,
  );

  const { detailUrl } = await createTechnicalSheet(page, {
    name:
      'Fiche M004 Exports',
    technicalSheetsUrl:
      context.dossierATechnicalSheetsUrl,
  });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await validateCurrentDraft(page, {
    comment:
      'Version officielle à exporter',
  });

  await page.goto(
    context.dossierATechnicalSheetsUrl,
  );

  const exportRow =
    page.getByRole('row')
      .filter({
        hasText:
          'Fiche M004 Exports',
      });

  await expect(
    exportRow.getByText(
      'Validée',
      { exact: true },
    ),
  ).toBeVisible();

  await exportRow.getByRole('button', {
    name: 'Actions de Fiche M004 Exports',
  }).click();
  await page.getByRole('button', {
    name: 'Prévisualiser',
    exact: true,
  }).click();

  const preview =
    page.getByRole('dialog');

  await expect(
    preview.getByRole('heading', {
      name:
        'Prévisualisation de la Fiche technique',
    }),
  ).toBeVisible();
  await expect(
    preview.getByText(
      'Fiche M004 Exports',
      { exact: true },
    ),
  ).toBeVisible();

  await preview
    .getByRole('button', {
      name: 'Fermer',
      exact: true,
    })
    .click();

  // Les exports sont disponibles sur la fiche validée, hors du menu de la liste.
  await page.goto(detailUrl);

  const exportButton = page.getByRole('button', {
    name: 'Exports',
    exact: true,
  });

  await expect(
    exportButton,
  ).toBeEnabled();
  await exportButton.click();

  await expect(
    page.getByRole('button', {
      name: '.pdf',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: '.xlsx',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', {
      name: '.csv',
    }),
  ).toBeVisible();

  const downloadPromise =
    page.waitForEvent('download');

  await page
    .getByRole('button', {
      name: '.csv',
    })
    .click();

  const download =
    await downloadPromise;

  expect(
    download.suggestedFilename(),
  ).toMatch(/\.csv$/);

  await expectVisibleToast(
    page,
    'Export CSV généré',
  );

  await page.goto(
    context.dashboardUrl,
  );

  const exportCard =
    page.getByRole('region', {
      name: 'Exports ce mois',
    });

  await expect(
    exportCard,
  ).toBeVisible();
  await expect(
    exportCard.getByText(
      '1 / 10',
      { exact: true },
    ),
  ).toBeVisible();

  const displayPreferencesTrigger =
    page.getByRole('button', {
      name:
        'Préférences d’affichage',
    });

  await expect(
    displayPreferencesTrigger,
  ).toBeEnabled();
  await displayPreferencesTrigger.click();

  const preferences =
    page.getByRole('dialog', {
      name:
        'Affichage du tableau de bord',
    });

  await expect(
    preferences,
  ).toBeVisible();

  const exportSwitch =
    preferences.getByRole('switch', {
      name:
        'Afficher Exports ce mois',
    });

  await expect(
    exportSwitch,
  ).toBeChecked();

  await exportSwitch.click();

  await expect(
    page.getByRole('region', {
      name: 'Exports ce mois',
    }),
  ).toHaveCount(0);

  await preferences
    .getByRole('button', {
      name: 'Enregistrer',
      exact: true,
    })
    .click();

  await expectVisibleToast(
    page,
    'Affichage du tableau de bord enregistré',
  );

  await expect(
    page.getByRole('region', {
      name: 'Exports ce mois',
    }),
  ).toHaveCount(0);
});

test('M-004 ambiguïté Article, changement de prix, actualisation automatique puis validation', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace({
      ambiguous: true,
    });

  await loginWithIdentity(
    page,
    context.identity,
  );

  await createTechnicalSheet(page, {
    name:
      'Fiche M004 Ambiguïté',
    technicalSheetsUrl:
      context.dossierATechnicalSheetsUrl,
  });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await page
    .getByRole('button', {
      name:
        'Actions pour '
        + context.productReferenceName,
    })
    .click();

  await page
    .getByRole('button', {
      name: 'Choisir un Article fournisseur',
    })
    .click();

  const articleSelect =
    page.getByRole('dialog')
      .getByRole('combobox', {
        name:
          'Article fournisseur pour '
          + context.productReferenceName,
      });

  await articleSelect.click();

  await page
    .getByRole('option')
    .filter({
      hasText:
        context.articleReference,
    })
    .first()
    .click();

  await replaceDossierNegotiatedPrice({
    workspaceId:
      context.workspaceId,
    dossierId:
      context.dossierA.id,
    articleId:
      context.articleId,
    sourceAmount:
      '12',
  });

  await page
    .getByRole('button', {
      name:
        'Valider la Fiche technique',
    })
    .click();

  const staleValidationDialog =
    page.getByRole('dialog');

  await staleValidationDialog
    .getByRole('button', {
      name:
        'Valider sans commentaire',
      exact: true,
    })
    .click();

  await expectVisibleToast(
    page,
    'Les données économiques ont changé. Les calculs ont été actualisés ; vérifiez-les puis validez à nouveau.',
  );

  await page.reload();

  await expect(
    page.getByText(
      'Valorisée',
      { exact: true },
    ),
  ).toHaveCount(0);
  await expect(
    page.getByText(
      'Calcul à actualiser',
      { exact: true },
    ),
  ).toHaveCount(0);
  await expect(
    page.getByRole('button', {
      name: 'Valider la Fiche technique',
    }),
  ).toBeEnabled();

  await page.getByRole('button', { name: 'Actualiser les coûts' }).click();
  await expectVisibleToast(page, 'Coûts actualisés');

  await validateCurrentDraft(page, {
    comment:
      'Validation après actualisation',
  });

  await page.getByRole('button', {
    name: 'Analyse',
  }).click();

  await expect(
    page.getByRole('heading', {
      name: 'Analyse de gestion',
    }),
  ).toBeVisible();

  await page.getByRole('tab', {
    name: 'Historique',
  }).click();

  await expect(
    page.getByText(
      'Validation après actualisation',
      { exact: true },
    ),
  ).toBeVisible();
});

test('M-004 copie A vers B sans finance source et valorise avec le prix du Dossier cible', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace({
      targetMarginBasisPoints: 6000,
    });

  await loginWithIdentity(
    page,
    context.identity,
  );

  await createTechnicalSheet(page, {
    name:
      'Fiche M004 Copie',
    technicalSheetsUrl:
      context.dossierATechnicalSheetsUrl,
  });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await validateCurrentDraft(page, {
    comment:
      'Source validée avant copie',
  });

  await page
    .getByRole('button', {
      name:
        'Copier vers un autre Dossier',
    })
    .click();

  const dialog =
    page.getByRole('dialog');

  await dialog
    .getByRole('combobox', {
      name: 'Dossier cible',
    })
    .click();

  await page
    .getByRole('option', {
      name:
        context.dossierB.name,
      exact: true,
    })
    .click();

  await dialog
    .getByRole('button', {
      name: 'Copier',
      exact: true,
    })
    .click();

  await expect(
    page.getByRole('heading', {
      name:
        'Fiche M004 Copie',
    }),
  ).toBeVisible();

  await expect(
    page.getByLabel(
      'Marge cible (%)',
    ),
  ).toHaveValue('60');

  await expect(
    page.getByText(/40,00/).first(),
  ).toBeVisible();

  await expect(
    page.getByText(/11,00/).first(),
  ).toBeVisible();
});

test('M-004 quota atteint bloque création et copie mais autorise la modification', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace({
      technicalSheetLimit: 1,
    });

  await loginWithIdentity(
    page,
    context.identity,
  );

  const { detailUrl } =
    await createTechnicalSheet(page, {
      name:
        'Fiche M004 Quota',
      technicalSheetsUrl:
        context.dossierATechnicalSheetsUrl,
    });

  await composeTechnicalSheet(page, {
    productReferenceName:
      context.productReferenceName,
  });

  await validateCurrentDraft(page, {
    comment:
      'Validation avant contrôle du quota',
  });

  await page.goto(
    context.dossierATechnicalSheetsUrl,
  );

  const quotaRow =
    page.getByRole('row')
      .filter({
        hasText:
          'Fiche M004 Quota',
      });

  await quotaRow.getByRole('button', {
    name: 'Actions de Fiche M004 Quota',
  }).click();
  await page.getByRole('button', {
    name: 'Modifier',
    exact: true,
  }).click();

  await expect(page)
    .toHaveURL(detailUrl);

  await expect(
    page.getByText(
      'Brouillon',
      { exact: true },
    ),
  ).toBeVisible();

  await page
    .getByRole('button', {
      name: 'Modifier',
      exact: true,
    })
    .click();

  const identityDialog =
    page.getByRole('dialog');

  await identityDialog
    .getByLabel(
      'Description / notes',
    )
    .fill(
      'Modification autorisée à la limite',
    );

  await identityDialog
    .getByRole('button', {
      name: 'Enregistrer',
    })
    .click();

  await expectVisibleToast(
    page,
    'Fiche technique mise à jour',
  );

  const copyWhileDraftOpen =
    page.getByRole('button', {
      name:
        'Copier vers un autre Dossier',
    });

  await expect(
    copyWhileDraftOpen,
  ).toBeDisabled();

  await validateCurrentDraft(page, {
    comment:
      'Modification autorisée à la limite',
  });

  await expectTechnicalSheetCapacity(page, {
    dashboardUrl: context.dashboardUrl,
    expected: '1 / 1',
    inDossiers: 1,
    inTrash: 0,
  });

  await page.goto(
    context.dossierATechnicalSheetsUrl,
  );

  await expect(
    page.getByRole('button', {
      name: 'Créer',
      exact: true,
    }),
  ).toBeDisabled();

  await page.goto(detailUrl);

  const copyButton = page.getByRole('button', {
    name:
      'Copier vers un autre Dossier',
  });
  await expect(copyButton).toBeEnabled();
  await copyButton.click();

  const dialog =
    page.getByRole('dialog');

  await dialog
    .getByRole('combobox', {
      name: 'Dossier cible',
    })
    .click();
  await page
    .getByRole('option', {
      name:
        context.dossierB.name,
      exact: true,
    })
    .click();
  await dialog
    .getByRole('button', {
      name: 'Copier',
      exact: true,
    })
    .click();

  await expect(
    dialog.getByRole('alert'),
  ).toContainText(
    /limite technical_sheets.*atteinte/i,
  );
});

test('M-004 corbeille conserve le quota, restauration le conserve et purge le libère', async ({ page }) => {
  const context =
    await provisionTechnicalSheetWorkspace();

  await loginWithIdentity(
    page,
    context.identity,
  );

  const { detailUrl } =
    await createTechnicalSheet(page, {
      name:
        'Fiche M004 Corbeille',
      technicalSheetsUrl:
        context.dossierATechnicalSheetsUrl,
    });

  await page
    .getByRole('button', {
      name:
        'Mettre la Fiche dans la Corbeille',
      exact: true,
    })
    .click();

  let confirmation =
    page.getByRole('dialog');

  await confirmation
    .getByRole('button', {
      name:
        'Mettre dans la corbeille',
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(
    context.dossierATechnicalSheetsUrl,
  );

  let capacityRegion =
    await expectTechnicalSheetCapacity(page, {
      dashboardUrl: context.dashboardUrl,
      expected: '1 / 10',
      inDossiers: 0,
      inTrash: 1,
    });

  await capacityRegion
    .getByRole('link', {
      name: /Dans la Corbeille/,
    })
    .click();

  await page
    .getByRole('button', {
      name: 'Restaurer',
      exact: true,
    })
    .click();

  await expectVisibleToast(
    page,
    'Fiche technique restaurée',
  );

  await expectTechnicalSheetCapacity(page, {
    dashboardUrl: context.dashboardUrl,
    expected: '1 / 10',
    inDossiers: 1,
    inTrash: 0,
  });

  await page.goto(detailUrl);

  await page
    .getByRole('button', {
      name:
        'Mettre la Fiche dans la Corbeille',
      exact: true,
    })
    .click();

  confirmation =
    page.getByRole('dialog');

  await confirmation
    .getByRole('button', {
      name:
        'Mettre dans la corbeille',
      exact: true,
    })
    .click();

  await expect(page).toHaveURL(
    context.dossierATechnicalSheetsUrl,
  );

  capacityRegion =
    await expectTechnicalSheetCapacity(page, {
      dashboardUrl: context.dashboardUrl,
      expected: '1 / 10',
      inDossiers: 0,
      inTrash: 1,
    });

  await capacityRegion
    .getByRole('link', {
      name: /Dans la Corbeille/,
    })
    .click();

  await page
    .getByRole('button', {
      name: 'Supprimer définitivement',
      exact: true,
    })
    .click();

  confirmation =
    page.getByRole('dialog');

  await confirmation
    .getByRole('button', {
      name: 'Supprimer définitivement',
      exact: true,
    })
    .click();

  await expectVisibleToast(
    page,
    'Fiche technique supprimée définitivement',
  );

  await expectTechnicalSheetCapacity(page, {
    dashboardUrl: context.dashboardUrl,
    expected: '0 / 10',
    inDossiers: 0,
    inTrash: 0,
  });
});
