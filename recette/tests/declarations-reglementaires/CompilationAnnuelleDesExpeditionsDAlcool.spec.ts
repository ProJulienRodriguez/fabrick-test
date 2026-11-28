import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Export_Sorties (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L3 — Déclarations réglementaires] Fen_Export_Sorties (« Compilation annuelle des expéditions d'alcool FranceAgrimer »)", () => {
  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Voir").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-ecran=\"Fen_Export_Sorties\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CAMPAGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
