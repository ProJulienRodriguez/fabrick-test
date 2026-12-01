import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Opération de manquant/inventaire » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Opérations de cave › Opération de manquant/inventaire", { tag: ["@page-operation-de-manquant-inventaire"] }, () => {
  test("Valider — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : création OPERATIONS_ENTETES.
    // Écriture attendue : modification COMPTEURS_ALCOOL.
  });

  test("Valider — règle OPE-R51", { tag: ["@regle-OPE-R51"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle OPE-R52", { tag: ["@regle-OPE-R52"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // [OPE-R51] la question n'est posée que sans feu rouge : inventaire du mois repris (jeu d'essai, opération 101 d'avril 2025,
    // site 1 / sous entrepositaire 1, DRM déposée jusqu'à janvier 2025), libellé saisi et un produit saisi par l'opérateur.
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2025-04-30");
    if (await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).isVisible()) {
      await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
      // « Reprendre la saisie » (inventaire existant) ou « Commencer la saisie » : « Oui ».
      const reprise = page.getByRole("button", { name: "Oui", exact: true });
      await reprise.waitFor({ state: 'visible', timeout: 3000 }).then(() => reprise.click(), () => undefined);
    }
    {
      const sel = ecran.getByRole("checkbox", { name: /^Sélectionner/ }).first();
      await sel.waitFor({ state: 'visible', timeout: 3000 }).then(() => sel.check(), () => undefined);
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Feux orange (jour de manquant) : « Il y a des avertissements. Valider ? » → « Oui » si elle s'affiche.
    {
      const avertissements = page.getByText("Il y a des avertissements.", { exact: false }).first();
      await avertissements.waitFor({ state: 'visible', timeout: 3000 }).then(() => page.getByRole("button", { name: "Oui", exact: true }).click(), () => undefined);
    }
    await expect(page.getByText("Confirmez-vous la validation de l'opération ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R48", { tag: ["@depend-appelant", "@regle-COM-R48"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R49", { tag: ["@depend-appelant", "@regle-COM-R49"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : D.R.M de … … déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R50", { tag: ["@depend-appelant", "@regle-COM-R50"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R51", { tag: ["@depend-appelant", "@regle-COM-R51"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R52", { tag: ["@depend-appelant", "@regle-COM-R52"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R53", { tag: ["@depend-appelant", "@regle-COM-R53"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R54", { tag: ["@depend-appelant", "@regle-COM-R54"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R55", { tag: ["@depend-appelant", "@regle-COM-R55"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R56", { tag: ["@depend-appelant", "@regle-COM-R56"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : Jour et mois de l'opération : … ne correspondent pas au paramétrage du jour et mois de manquant : …", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R57", { tag: ["@depend-appelant", "@regle-COM-R57"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R58", { tag: ["@depend-appelant", "@regle-COM-R58"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R59", { tag: ["@depend-appelant", "@regle-COM-R59"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R60", { tag: ["@depend-appelant", "@regle-COM-R60"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R61", { tag: ["@depend-appelant", "@regle-COM-R61"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R62", { tag: ["@depend-appelant", "@regle-COM-R62"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R63", { tag: ["@depend-appelant", "@regle-COM-R63"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R64", { tag: ["@depend-appelant", "@regle-COM-R64"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R65", { tag: ["@depend-appelant", "@regle-COM-R65"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R66", { tag: ["@depend-appelant", "@regle-COM-R66"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R67", { tag: ["@depend-appelant", "@regle-COM-R67"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R68", { tag: ["@depend-appelant", "@regle-COM-R68"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R69", { tag: ["@depend-appelant", "@regle-COM-R69"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R70", { tag: ["@depend-appelant", "@regle-COM-R70"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R71", { tag: ["@depend-appelant", "@regle-COM-R71"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R72", { tag: ["@depend-appelant", "@regle-COM-R72"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R73", { tag: ["@depend-appelant", "@regle-COM-R73"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R74", { tag: ["@depend-appelant", "@regle-COM-R74"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R75", { tag: ["@depend-appelant", "@regle-COM-R75"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R76", { tag: ["@depend-appelant", "@regle-COM-R76"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R77", { tag: ["@depend-appelant", "@regle-COM-R77"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R78", { tag: ["@depend-appelant", "@regle-COM-R78"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R79", { tag: ["@depend-appelant", "@regle-COM-R79"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R80", { tag: ["@depend-appelant", "@regle-COM-R80"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R81", { tag: ["@depend-appelant", "@regle-COM-R81"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R82", { tag: ["@depend-appelant", "@regle-COM-R82"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R83", { tag: ["@depend-appelant", "@regle-COM-R83"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R84", { tag: ["@depend-appelant", "@regle-COM-R84"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R85", { tag: ["@depend-appelant", "@regle-COM-R85"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R86", { tag: ["@depend-appelant", "@regle-COM-R86"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R87", { tag: ["@depend-appelant", "@regle-COM-R87"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R88", { tag: ["@depend-appelant", "@regle-COM-R88"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R89", { tag: ["@depend-appelant", "@regle-COM-R89"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R90", { tag: ["@depend-appelant", "@regle-COM-R90"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R91", { tag: ["@depend-appelant", "@regle-COM-R91"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R92", { tag: ["@depend-appelant", "@regle-COM-R92"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R93", { tag: ["@depend-appelant", "@regle-COM-R93"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R94", { tag: ["@depend-appelant", "@regle-COM-R94"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R95", { tag: ["@depend-appelant", "@regle-COM-R95"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R96", { tag: ["@depend-appelant", "@regle-COM-R96"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R97", { tag: ["@depend-appelant", "@regle-COM-R97"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : Sous entrepositaire : '…' différent du sous entrepositaire externe : '…'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R98", { tag: ["@depend-appelant", "@regle-COM-R98"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R99", { tag: ["@depend-appelant", "@regle-COM-R99"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R100", { tag: ["@depend-appelant", "@regle-COM-R100"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R101", { tag: ["@depend-appelant", "@regle-COM-R101"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R102", { tag: ["@depend-appelant", "@regle-COM-R102"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R103", { tag: ["@depend-appelant", "@regle-COM-R103"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R104", { tag: ["@depend-appelant", "@regle-COM-R104"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R105", { tag: ["@depend-appelant", "@regle-COM-R105"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R106", { tag: ["@depend-appelant", "@regle-COM-R106"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider l'inventaire", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Commencer la saisie — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Commencer la saisie — règle OPE-R53", { tag: ["@regle-OPE-R53"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Commencer la saisie — règle OPE-R54", { tag: ["@regle-OPE-R54"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    // « Mois » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de l'inventaire", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'inventaire", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
    await expect(page.getByText("Opération en cours de modification sur un autre poste", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Commencer la saisie — règle OPE-R55", { tag: ["@regle-OPE-R55"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
    // Message attendu : Une opération de Manquant/Inventaire existe déjà pour : Le mois de : … Le site apporteur : … Le sous entrepositaire : … Opération N° … Confirmez-vous la reprise de saisie de cette opération ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Commencer la saisie — règle OPE-R56", { tag: ["@regle-OPE-R56"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Commencer la saisie", exact: true }).click();
    // Message attendu : Confirmez-vous le début d'inventaire pour : Site apporteur : … Sous entrepositaire : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-page=\"operation-de-manquant-inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
