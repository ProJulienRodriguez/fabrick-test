import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des données de Douence » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des données de Douence", { tag: ["@page-importation-des-donnees-de-douence"] }, () => {
  test("SelRepertoire — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R35", { tag: ["@regle-IMP-R35"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation Douence » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner un répertoire d'importation", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R36", { tag: ["@regle-IMP-R36"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation Douence » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    // Message attendu : Le fichier : … est absent du répertoire : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelRepertoire — règle IMP-R37", { tag: ["@regle-IMP-R37"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Répertoire des fichiers d'importation Douence » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le répertoire", exact: true }).click();
    // Message attendu : La table : … comporte déjà des enregistrements, les enregistrements du fichier déjà présents dans la table seront ignorés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    // « Retour aux fichiers attendus » est à l'étape 2 de la page : « Voir » l'affiche d'abord.
    await ecran.getByRole("link", { name: "Voir", exact: true }).first().click();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Enregistrement lucolonne « Somme » d'origine" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Retour aux fichiers attendus", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation Douence", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation Douence", { exact: true }).fill("Essai");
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
    // Écriture attendue : création DEPOTS.
    // Écriture attendue : création TRANSPORTEURS.
    // Écriture attendue : création ZCODESPOSTAUX.
    // Écriture attendue : création ZONE_VITICOLE.
    // Écriture attendue : création MODE_REGLEMENT.
    // Écriture attendue : création CONTACTS.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création VITI_SERVICES.
    // Écriture attendue : création VITI_COMMUNES.
    // Écriture attendue : création APPORTEURS.
  });

  test("Valider — règle IMP-R38", { tag: ["@regle-IMP-R38"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Répertoire des fichiers d'importation Douence", { exact: true }).isVisible()) await ecran.getByLabel("Répertoire des fichiers d'importation Douence", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Valider l'importation des fichiers", exact: true }).click();
    await expect(page.getByText("Confirmez-vous l'importation des fichiers ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-douence");
    const ecran = page.locator("[data-page=\"importation-des-donnees-de-douence\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
