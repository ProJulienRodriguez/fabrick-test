import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine RestaureAffich (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] RestaureAffich (« Restauration des paramètres par défaut d'affichage »)", () => {
  test("Exécuter (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
  });

  test("Exécuter (F5) — règle RestaureAffich/BtnOK.Clic/R1 : nbMDI_OUVERT(slisteFens) > 0", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage.", { exact: false }).first()).toBeVisible();
  });

  test("Exécuter (F5) — règle RestaureAffich/BtnOK.Clic/R2 : Dialogue(<§?183528C6017FDCC1§>) = 2", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Importer les affichages — cas nominal", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Export1").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Importer les affichages — règle RestaureAffich/Btn_Export1.Clic/R1 : ErreurDétectée", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Export1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Exporter les affichages — cas nominal", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Export").click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Exporter les affichages — règle RestaureAffich/Btn_Export.Clic/R1 : ErreurDétectée", async ({ page }) => {
    await page.goto("/#/restauration-des-parametres-par-defaut-d");
    const ecran = page.locator("[data-ecran=\"RestaureAffich\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Sel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Export").click();
    await expect(ecran.first()).toBeVisible();
  });
});
