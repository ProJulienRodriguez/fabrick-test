import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des collectes » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des collectes", { tag: ["@page-importation-des-collectes"] }, () => {
  test.fixme("Sélectionner le fichier — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    const choixFichier = page.waitForEvent('filechooser', { timeout: 10000 });
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await (await choixFichier).setFiles({ name: 'essai.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 essai') });
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Dialogue attendu : fSélecteur (ouverture d'un fichier) (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R31", { tag: ["@regle-IMP-R31"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner un fichier d'importation", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R32", { tag: ["@regle-IMP-R32"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Fichier des collectes", { exact: true }).isVisible()) await ecran.getByLabel("Fichier des collectes", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).check();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Ligne : … … CVI : … inconnu.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sélectionner le fichier — règle IMP-R33", { tag: ["@regle-IMP-R33"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Fichier des collectes", { exact: true }).isVisible()) await ecran.getByLabel("Fichier des collectes", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).check();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Ligne : … … CVI : … en doublon dans les apporteurs.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L20", "@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Fichier des collectes", { exact: true }).isVisible()) await ecran.getByLabel("Fichier des collectes", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Remise à zéro des collectes avant l'importation", exact: true }).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'importation des collectes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
  });

  test("Valider — règle IMP-R34", { tag: ["@regle-IMP-R34"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'importation des collectes", exact: true }).click();
    await expect(page.getByText("Confirmez-vous l'importation des collectes ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'importation des collectes", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-page=\"importation-des-collectes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
