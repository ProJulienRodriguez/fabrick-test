import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des données de MultiVin » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des données de MultiVin", { tag: ["@page-importation-des-donnees-de-multivin"] }, () => {
  test("SelRepertoire — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R11", { tag: ["@regle-IMP-R11"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation MultiVin » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner un répertoire d'importation", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R12", { tag: ["@regle-IMP-R12"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation MultiVin » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    // Message attendu : Le fichier : … est absent du répertoire : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R13", { tag: ["@regle-IMP-R13"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation MultiVin » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Campagne d'affectation des parts sociales", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    // Message attendu : La table : … comporte déjà des enregistrements, les enregistrements du fichier déjà présents dans la table seront ignorés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R14", { tag: ["@regle-IMP-R14"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).fill("Essai");
    // « Campagne d'affectation des parts sociales » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    await expect(page.getByText("La campagne d'affectation des parts sociales ,'est pas sélectionnée.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    // « Retour aux fichiers attendus » est à l'étape 2 de la page : « Voir » l'affiche d'abord.
    await ecran.getByRole("link", { name: "Voir", exact: true }).first().click();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Enregistrement lucolonne « Somme » d'origine" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Retour aux fichiers attendus", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).fill("Essai");
    // « Campagne d'affectation des parts sociales » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'importation des fichiers", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : création VITI_RECETTES_DOUANES.
    // Écriture attendue : création ZCODESPOSTAUX.
    // Écriture attendue : création VITI_SERVICES.
    // Écriture attendue : création VITI_COMMUNES.
    // Écriture attendue : création TYPE_APPORTEUR.
    // Écriture attendue : création TRANSPORTEURS.
    // Écriture attendue : création MODE_REGLEMENT.
    // Écriture attendue : création SECTEUR.
    // Écriture attendue : création DISTILLERIE_APPORTEUSE.
    // Écriture attendue : création SITES_DISTILLERIES.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION.
    // Écriture attendue : création CONTACTS.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création RACINE_COMPTABLE.
    // Écriture attendue : création APPORTEURS.
    // Écriture attendue : création DECLARATION_RECOLTE.
    // Écriture attendue : création CCCAVET4.
    // Écriture attendue : modification APPORTEURS.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : création PARTS_LIBELLE_MVT.
    // Écriture attendue : création PARTS_CODEMVT.
    // Écriture attendue : création PARTS_TYPES.
    // Écriture attendue : création PARTS_HISTORIQUE_MVT.
  });

  test("Valider — règle IMP-R15", { tag: ["@regle-IMP-R15"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).fill("Essai");
    // « Campagne d'affectation des parts sociales » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider l'importation des fichiers", exact: true }).click();
    await expect(page.getByText("Confirmez-vous l'importation des fichiers de Violes ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation MultiVin", { exact: true }).fill("Essai");
    // « Campagne d'affectation des parts sociales » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider l'importation des fichiers", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-multivin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
