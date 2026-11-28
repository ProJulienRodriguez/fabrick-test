import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Composant_Champs_Complementaires.Fen_Calendrier (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] Composant_Champs_Complementaires.Fen_Calendrier (« Sélection d'une date »)", () => {
  test("ImgJour — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/complements");
    await page.locator("[data-ecran=\"Fen_Complements\"]").getByTestId("Image").click();
    const ecran = page.locator("[data-ecran=\"Composant_Champs_Complementaires.Fen_Calendrier\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("ImgJour").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/complements");
    await page.locator("[data-ecran=\"Fen_Complements\"]").getByTestId("Image").click();
    const ecran = page.locator("[data-ecran=\"Composant_Champs_Complementaires.Fen_Calendrier\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Quitter").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/complements");
    await page.locator("[data-ecran=\"Fen_Complements\"]").getByTestId("Image").click();
    const ecran = page.locator("[data-ecran=\"Composant_Champs_Complementaires.Fen_Calendrier\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_OK").click();
    await expect(ecran.first()).toBeHidden();
  });
});
