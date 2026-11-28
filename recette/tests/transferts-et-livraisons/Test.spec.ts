import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_test (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L1 — Transferts et livraisons] Fen_test (« test »)", () => {
  test("Dialogue — cas nominal", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dialogue1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouinon — cas nominal", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ouinon1").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : ouinon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("erreur — cas nominal", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("erreur1").click();
    // Dialogue attendu : erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("avertissement — cas nominal", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("avertissement1").click();
    // Dialogue attendu : avertissement (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("réel — cas nominal", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ouinon2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("réel — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-ecran=\"Fen_test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sélecteur1 : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interrupteur1").isVisible()) await ecran.getByTestId("Interrupteur1").check();
    // Combo_TYPEVIN : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Ouinon3").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : création BON_LIVRAISON.
  });
});
