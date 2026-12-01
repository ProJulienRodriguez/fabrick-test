import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Opération de vente » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Opérations de cave › Opération de vente", { tag: ["@page-operation-de-vente"] }, () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-produits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Ajouter — règle COM-R48", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R48"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R49", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R49"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : D.R.M de … … déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle COM-R50", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R50"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R51", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R51"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R52", { tag: ["@depend-appelant", "@regle-COM-R52"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R53", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R53"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R54", { tag: ["@depend-appelant", "@regle-COM-R54"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R55", { tag: ["@depend-appelant", "@regle-COM-R55"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R56", { tag: ["@depend-appelant", "@regle-COM-R56"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : Jour et mois de l'opération : … ne correspondent pas au paramétrage du jour et mois de manquant : …", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle COM-R57", { tag: ["@depend-appelant", "@regle-COM-R57"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R58", { tag: ["@depend-appelant", "@regle-COM-R58"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R59", { tag: ["@depend-appelant", "@regle-COM-R59"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R60", { tag: ["@depend-appelant", "@regle-COM-R60"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R61", { tag: ["@depend-appelant", "@regle-COM-R61"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R62", { tag: ["@depend-appelant", "@regle-COM-R62"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R63", { tag: ["@depend-appelant", "@regle-COM-R63"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R64", { tag: ["@depend-appelant", "@regle-COM-R64"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R65", { tag: ["@depend-appelant", "@regle-COM-R65"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R66", { tag: ["@depend-appelant", "@regle-COM-R66"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R67", { tag: ["@depend-appelant", "@regle-COM-R67"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R68", { tag: ["@depend-appelant", "@regle-COM-R68"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R69", { tag: ["@depend-appelant", "@regle-COM-R69"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R70", { tag: ["@depend-appelant", "@regle-COM-R70"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R71", { tag: ["@depend-appelant", "@regle-COM-R71"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R72", { tag: ["@depend-appelant", "@regle-COM-R72"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R73", { tag: ["@depend-appelant", "@regle-COM-R73"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R74", { tag: ["@depend-appelant", "@regle-COM-R74"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R75", { tag: ["@depend-appelant", "@regle-COM-R75"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle COM-R76", { tag: ["@depend-appelant", "@regle-COM-R76"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R77", { tag: ["@depend-appelant", "@regle-COM-R77"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R78", { tag: ["@depend-appelant", "@regle-COM-R78"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R79", { tag: ["@depend-appelant", "@regle-COM-R79"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R80", { tag: ["@depend-appelant", "@regle-COM-R80"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R81", { tag: ["@depend-appelant", "@regle-COM-R81"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R82", { tag: ["@depend-appelant", "@regle-COM-R82"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle COM-R83", { tag: ["@depend-appelant", "@regle-COM-R83"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R84", { tag: ["@depend-appelant", "@regle-COM-R84"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R85", { tag: ["@depend-appelant", "@regle-COM-R85"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R86", { tag: ["@depend-appelant", "@regle-COM-R86"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R87", { tag: ["@depend-appelant", "@regle-COM-R87"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R88", { tag: ["@depend-appelant", "@regle-COM-R88"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R89", { tag: ["@depend-appelant", "@regle-COM-R89"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R90", { tag: ["@depend-appelant", "@regle-COM-R90"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R91", { tag: ["@depend-appelant", "@regle-COM-R91"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R92", { tag: ["@depend-appelant", "@regle-COM-R92"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R93", { tag: ["@depend-appelant", "@regle-COM-R93"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R94", { tag: ["@depend-appelant", "@regle-COM-R94"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R95", { tag: ["@depend-appelant", "@regle-COM-R95"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R96", { tag: ["@depend-appelant", "@regle-COM-R96"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R97", { tag: ["@depend-appelant", "@regle-COM-R97"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : Sous entrepositaire : '…' différent du sous entrepositaire externe : '…'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle COM-R98", { tag: ["@depend-appelant", "@regle-COM-R98"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R99", { tag: ["@depend-appelant", "@regle-COM-R99"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R100", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R100"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R101", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R101"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R102", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R102"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Client » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R103", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R103"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R104", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R104"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R105", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R105"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    // « Type de sortie » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R106", { tag: ["@attend-L14", "@depend-appelant", "@regle-COM-R106"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Type de régie » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Site apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Sous entrepositaire", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Sous entrepositaire", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Client", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Client", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de sortie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de sortie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Type de régie", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de régie", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("link", { name: "Ajouter un produit", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever la ligne", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle OPE-R6", { tag: ["@attend-L14", "@regle-OPE-R6"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    // « Client » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    // « Type de sortie » : choisir une valeur dans la liste.
    // « Type de régie » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Enlever la ligne", exact: true }).click();
    // Message attendu : Confirmez-vous la suppression de la ligne N° : … Produit : ….CODE_PRODUIT] Quantité : ….QTE].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    // « Client » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    // « Type de sortie » : choisir une valeur dans la liste.
    // « Type de régie » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Écriture attendue : création OPERATIONS_ENTETES.
    // Écriture attendue : modification COMPTEURS_ALCOOL.
    // Écriture attendue : suppression OPERATIONS_LIGNES.
    // Écriture attendue : suppression OPERATIONS_ENTETES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
  });

  test("Valider — règle OPE-R7", { tag: ["@regle-OPE-R7"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle OPE-R8", { tag: ["@attend-L14", "@regle-OPE-R8"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await expect(page.getByText("Confirmez-vous la validation de l'opération ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle OPE-R9", { tag: ["@regle-OPE-R9"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    // « Client » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    // « Type de sortie » : choisir une valeur dans la liste.
    // « Type de régie » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R107", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R107"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Date de l'opération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Libellé de l'opération", { exact: true }).isVisible()) await ecran.getByLabel("Libellé de l'opération", { exact: true }).fill("Essai");
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Sous entrepositaire » : choisir une valeur dans la liste.
    // « Client » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("1");
    // « Type de sortie » : choisir une valeur dans la liste.
    // « Type de régie » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression de l'opération", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    // « Parcours » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de plomb", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de plomb", { exact: true }).fill("1");
    if (await ecran.getByLabel("Délai en heures", { exact: true }).isVisible()) await ecran.getByLabel("Délai en heures", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("ou délai en jours", { exact: true }).isVisible()) await ecran.getByLabel("ou délai en jours", { exact: true }).fill("1");
    if (await ecran.getByLabel("Heure de départ", { exact: true }).isVisible()) await ecran.getByLabel("Heure de départ", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Point de sortie CEE", { exact: true }).isVisible()) await ecran.getByLabel("Point de sortie CEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).isVisible()) await ecran.getByLabel("Autre précision concernant le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° ordre", { exact: true }).isVisible()) await ecran.getByLabel("N° ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de début", { exact: true }).isVisible()) await ecran.getByLabel("Date de début", { exact: true }).fill("2026-01-01");
    // « Destinataire » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Suppression d'opération ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R6", { tag: ["@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Valider — règle COM-R108", { tag: ["@depend-appelant", "@regle-COM-R108"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'opération", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Suppression des lignes de stocks échouées, opération abandonnée ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Régie — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Régie : transport et accompagnement", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    // « Régie » n'est visible que pour une régie DAE carburation, DAE sortie bouche, DSAE ou demi-tarif
    // (Opération de vente, controles_champs : Régie : transport et accompagnement..Visible), proposées pour le type de sortie « Vente ».
    await ecran.getByLabel("Type de sortie", { exact: true }).selectOption({ label: "Vente" });
    await ecran.getByLabel("Type de régie", { exact: true }).selectOption({ label: "DAE carburation" });
    await ecran.getByRole("link", { name: "Régie : transport et accompagnement", exact: true }).first().click();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Retour", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dématérialisation — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    // « Dématérialisation DAE / DSA » est à l'étape 2 de la page : « Régie : transport et accompagnement » l'affiche d'abord.
    // « Régie » n'est visible que pour une régie DAE carburation, DAE sortie bouche, DSAE ou demi-tarif
    // (Opération de vente, controles_champs : Régie : transport et accompagnement..Visible), proposées pour le type de sortie « Vente ».
    await ecran.getByLabel("Type de sortie", { exact: true }).selectOption({ label: "Vente" });
    await ecran.getByLabel("Type de régie", { exact: true }).selectOption({ label: "DAE carburation" });
    await ecran.getByRole("link", { name: "Régie : transport et accompagnement", exact: true }).first().click();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dématérialisation DAE / DSA", exact: true }).click();
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-page=\"operation-de-vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
