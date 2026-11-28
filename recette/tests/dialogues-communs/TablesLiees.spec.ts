import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Selection_Tables_Lies (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] Fen_Selection_Tables_Lies (« Tables liées »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/tables-liees");
    const ecran = page.locator("[data-ecran=\"Fen_Selection_Tables_Lies\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("ID_Primaire").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Valider").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/tables-liees");
    const ecran = page.locator("[data-ecran=\"Fen_Selection_Tables_Lies\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("ID_Primaire").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });
});
