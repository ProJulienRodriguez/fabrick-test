import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des apports", { tag: ["@page-importation-des-apports"] }, () => {
  test("Sélectionner le fichier — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    const choixFichier = page.waitForEvent('filechooser', { timeout: 10000 });
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await (await choixFichier).setFiles({ name: 'essai.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 essai') });
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : fSélecteur (ouverture d'un fichier) (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R43", { tag: ["@regle-IMP-R43"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    // « Apports du » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("La date de début n'est pas renseignée !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R44", { tag: ["@regle-IMP-R44"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    // « Au » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("La date de fin n'est pas renseignée !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R45", { tag: ["@regle-IMP-R45"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le fichier de l'application quai Winstar n°1 n'est pas accessible !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R46", { tag: ["@regle-IMP-R46"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    // Complété : la règle porte sur la base n° 2 (`SI Sél_BaseWinstar[2]`, fen_import_apport.md l. 157-158) :
    // la source de l'application de quai est dépliée, puis la base n° 2 est choisie.
    await ecran.getByText("1 bis. Source : base de l'application de quai", { exact: true }).click();
    await ecran.getByRole("radio", { name: "Application de quai n° 2", exact: true }).check();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le fichier de l'application quai Winstar n°2 n'est pas accessible !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R47", { tag: ["@regle-IMP-R47"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : … n'a pas été saisi !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R48", { tag: ["@regle-IMP-R48"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Modèle d'import » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Modèle d'import obligatoire !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R49", { tag: ["@regle-IMP-R49"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Modèle d'import » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    // Complété : la règle suppose un modèle choisi (`PAS (CMB_ModeleImport <= 0)`, fen_import_apport.md l. 491) dont
    // le paramétrage n'est pas viable : le modèle d'essai sans champ du jeu d'essai (imports-de-donnees.sql, 101).
    await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption({ label: "MOD-ESS-101 - Modèle d'essai sans champ" });
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le modèle choisi n'est pas correctement configuré !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R50", { tag: ["@regle-IMP-R50"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Pas de fichier sélectionné !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R51", { tag: ["@regle-IMP-R51"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    // Complété : la règle suppose un chemin saisi (`PAS (SC_SelecteurFichier ~~ "")`, fen_import_apport.md l. 494-497)
    // qui ne désigne aucun fichier.
    await ecran.getByLabel("Fichier", { exact: true }).fill("apports-inexistant.csv");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le fichier sélectionné n'existe pas !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R114", { tag: ["@depend-appelant", "@regle-COM-R114"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Valeur par défaut du champ … incorrecte.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R115", { tag: ["@depend-appelant", "@regle-COM-R115"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Paramétrage du champ … obligatoire.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R116", { tag: ["@depend-appelant", "@regle-COM-R116"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Identification de l'apporteur (code ou CVI) obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R117", { tag: ["@depend-appelant", "@regle-COM-R117"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R118", { tag: ["@depend-appelant", "@regle-COM-R118"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R119", { tag: ["@depend-appelant", "@regle-COM-R119"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le poids brut est paramétré mais pas la tare", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R120", { tag: ["@depend-appelant", "@regle-COM-R120"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("La tare est paramétrée mais pas le poids brut", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R121", { tag: ["@depend-appelant", "@regle-COM-R121"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Aucun poids, ni le volume ne sont paramétrés", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R122", { tag: ["@depend-appelant", "@regle-COM-R122"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Le numéro par défaut doit être supérieur à 0 !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Modèle d'import", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Modèle d'import", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Retour à la source » est à l'étape 2 de la page : « Suivant : contrôler les tickets » l'affiche d'abord.
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Retour à la source", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Modèle d'import » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Suivant — règle COM-R124", { tag: ["@depend-appelant", "@regle-COM-R124"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    await expect(page.getByText("pas encore, développé", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Suivant — règle COM-R125", { tag: ["@depend-appelant", "@regle-COM-R125"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : cas … inattendu.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R126", { tag: ["@depend-appelant", "@regle-COM-R126"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R127", { tag: ["@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R128", { tag: ["@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R129", { tag: ["@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R130", { tag: ["@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R131", { tag: ["@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R132", { tag: ["@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R133", { tag: ["@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R134", { tag: ["@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R135", { tag: ["@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R136", { tag: ["@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R137", { tag: ["@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle COM-R138", { tag: ["@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Afficher le contrôle du ticket", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal (2)", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Modèle d'import » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider — cas nominal", { tag: ["@attend-L15", "@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Valider l'import des tickets valides » est à l'étape 2 de la page : « Suivant : contrôler les tickets » l'affiche d'abord.
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Modèle d'import » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Zone » : choisir une valeur dans la liste.
    // « Type de vin » : choisir une valeur dans la liste.
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'apport", { exact: true }).isVisible()) await ecran.getByLabel("N° d'apport", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Degré analysé", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Transport adhérent", exact: true }).check();
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).isVisible()) await ecran.getByLabel("Rechercher le site d'apport", { exact: true }).fill("Essai");
    // « Application de quai n° 2 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'import des tickets valides", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : création apports.
  });

  test("Valider — règle IMP-R52", { tag: ["@regle-IMP-R52"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Valider l'import des tickets valides » est à l'étape 2 de la page : « Suivant : contrôler les tickets » l'affiche d'abord.
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'import des tickets valides", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle COM-R139", { tag: ["@depend-appelant", "@regle-COM-R139"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Valider l'import des tickets valides » est à l'étape 2 de la page : « Suivant : contrôler les tickets » l'affiche d'abord.
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'import des tickets valides", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Importation d'apports Erreur à l'ouverture de la transaction ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Valider — règle COM-R140", { tag: ["@depend-appelant", "@regle-COM-R140"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    // « Valider l'import des tickets valides » est à l'étape 2 de la page : « Suivant : contrôler les tickets » l'affiche d'abord.
    await ecran.getByRole("button", { name: "Suivant : contrôler les tickets", exact: true }).nth(0).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'import des tickets valides", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Importation d'apports Erreur lors de l'écriture de l'apport ligne ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-page=\"importation-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
