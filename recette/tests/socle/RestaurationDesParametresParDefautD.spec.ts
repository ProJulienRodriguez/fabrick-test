import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Restauration des paramètres par défaut d'affichage » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Restauration des paramètres par défaut d'affichage", { tag: ["@page-restauration-des-parametres-par-defaut-d"] }, () => {
  test("Exécuter (F5) — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exécuter (F5)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
  });

  test("Exécuter (F5) — règle SOC-R5", { tag: ["@hors-perimetre", "@regle-SOC-R5"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exécuter (F5)", exact: true }).click();
    await expect(page.getByText("Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Exécuter (F5) — règle SOC-R6", { tag: ["@hors-perimetre", "@regle-SOC-R6"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exécuter (F5)", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Importer les affichages — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer les affichages", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'erreur attendu.
  });

  test("Importer les affichages — règle SOC-R7", { tag: ["@hors-perimetre", "@regle-SOC-R7"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer les affichages", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Exporter les affichages — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exporter les affichages", exact: true }).click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Exporter les affichages — règle SOC-R8", { tag: ["@hors-perimetre", "@regle-SOC-R8"] }, async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exporter les affichages", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
