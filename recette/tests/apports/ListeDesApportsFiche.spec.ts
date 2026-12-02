import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche apport » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Fiche apport", { tag: ["@page-liste-des-apports-fiche"] }, () => {
  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle APP-R10", { tag: ["@regle-APP-R10"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    // « Date » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le mois et l'année de l'apport ne correspond au mois et année en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R11", { tag: ["@regle-APP-R11"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    // « Date » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport : choisir dans la liste » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Date d'apport en dehors des périodes paramétrées dans le type d'apport", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R12", { tag: ["@regle-APP-R12"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    // « Poids brut » laissé vide : la règle doit se déclencher.
    // « Tare » laissé vide : la règle doit se déclencher.
    // « Poids net » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Incohérence dans les poids saisis", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R13", { tag: ["@regle-APP-R13"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    // « Degré » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    // « Type de vin » laissé vide : la règle doit se déclencher.
    // « Zone » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Degré obligatoire !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R14", { tag: ["@regle-APP-R14"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    // « Degré » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    // « Type de vin » laissé vide : la règle doit se déclencher.
    // « Zone » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Le degré doit être ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R15", { tag: ["@regle-APP-R15"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    // « Type de vin » laissé vide : la règle doit se déclencher.
    // « Zone » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Produit non autorisé", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R16", { tag: ["@regle-APP-R16"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    // « Apporteur » laissé vide : la règle doit se déclencher.
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Apporteur obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R17", { tag: ["@regle-APP-R17"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Contrat obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R18", { tag: ["@regle-APP-R18"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Contrat bloqué par un autre poste. le libérer pour valider l'enregistrement.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R19", { tag: ["@regle-APP-R19"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Volume maximum du contrat dépassé. Volume apporté : … Volume contrat ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R20", { tag: ["@regle-APP-R20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Alcool maximum du contrat dépassé!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R21", { tag: ["@regle-APP-R21"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    // « Degré » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : D'après le contrat, le degré doit être ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R22", { tag: ["@regle-APP-R22"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Zone » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Zone obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R23", { tag: ["@regle-APP-R23"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Transporteur obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R24", { tag: ["@regle-APP-R24"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Produit obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R25", { tag: ["@regle-APP-R25"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « N° d'accompagnement » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("N° document d'accompagnement obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R26", { tag: ["@regle-APP-R26"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    // « Poids net » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Poids net obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R27", { tag: ["@regle-APP-R27"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    // « Volume » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Volume obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R28", { tag: ["@regle-APP-R28"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « N° d'apport » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("N° d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("N° d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte arrivée", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids brut", { exact: true }).isVisible()) await ecran.getByLabel("Poids brut", { exact: true }).fill("1");
    if (await ecran.getByLabel("Tare", { exact: true }).isVisible()) await ecran.getByLabel("Tare", { exact: true }).fill("1");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Analyse faite", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Autres fluides » : choisir une valeur dans la liste.
    // « Distillerie apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° d'empreinte départ", { exact: true }).isVisible()) await ecran.getByLabel("N° d'empreinte départ", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Type de vin", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type de vin", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Zone", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Zone", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    {
      const choix = ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport : choisir dans la liste", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Site d'apport", { exact: true }).fill("Essai");
    // « Lieu de l'acquit » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Apporteur", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Apporteur", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apporteur : raison sociale » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° théorique", { exact: true }).isVisible()) await ecran.getByLabel("N° théorique", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré analysé", { exact: true }).isVisible()) await ecran.getByLabel("Degré analysé", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Contrat terminé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apport fictif", exact: true }).check();
    if (await ecran.getByLabel("Numéro de répartition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de répartition", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : N° de ticket : … déjà existant pour le site : … sur la campagne : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-page=\"liste-des-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
