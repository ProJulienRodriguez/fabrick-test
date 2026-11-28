import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Recalcul_Stocks (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L16 — Stocks et cuverie] Fen_Recalcul_Stocks (« Recalcul des stocks »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
  });

  test("Valider — règle Fen_Recalcul_Stocks/RAD_VALIDE/R1 : Sel_Periode = 2 ET Cmb_Inventaire..ValeurMémorisée < 1", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel_Periode laissé vide : la règle doit se déclencher.
    // Cmb_Inventaire laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_Recalcul_Stocks/RAD_VALIDE/R2 : Dialogue(\"Confirmez-vous le recalcul des stocks depuis : %1\", sPeriode) = 2", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel_Periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    {
      const choix = ecran.getByTestId("Cmb_Inventaire").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Inventaire").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Confirmez-vous le recalcul des stocks depuis : [sPeriode].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-ecran=\"Fen_Recalcul_Stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
