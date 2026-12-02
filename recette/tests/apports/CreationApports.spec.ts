import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Création d'apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Création d'apports", { tag: ["@page-creation-apports"] }, () => {
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test.fixme("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R1", { tag: ["@regle-APP-R1"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).check();
    // « Date » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le mois et l'année de l'apport ne correspond au mois et année en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R2", { tag: ["@regle-APP-R2"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site d'apport obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R3", { tag: ["@regle-APP-R3"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type d'apport obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R4", { tag: ["@regle-APP-R4"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Autres fluides » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).check();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type de produit obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R5", { tag: ["@regle-APP-R5"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Site d'apport » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).check();
    // « Date » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Date d'apport en dehors des périodes paramétrées dans le type d'apport", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle APP-R6", { tag: ["@regle-APP-R6"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Saisie des numéros d'empreinte", exact: true }).check();
    // « Date » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Date d'apport obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — règle COM-R36", { tag: ["@depend-appelant", "@regle-COM-R36"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Autres fluides » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le libellé ne contient pas \"*\" !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-page=\"creation-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
