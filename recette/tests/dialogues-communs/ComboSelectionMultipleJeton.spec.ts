import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_Popup_Combo_Selection_Multiple_jeton (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] FEN_Popup_Combo_Selection_Multiple_jeton (« Popup Combo Selection Multiple jeton »)", () => {
  test("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/combo-selection-multiple-jeton");
    const ecran = page.locator("[data-ecran=\"FEN_Popup_Combo_Selection_Multiple_jeton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Valider").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/combo-selection-multiple-jeton");
    const ecran = page.locator("[data-ecran=\"FEN_Popup_Combo_Selection_Multiple_jeton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });
});
