import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_RecapApports (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] FEN_RecapApports (« Récapitulatif des apports »)", () => {
  test("Filtrer — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Filtrer").click();
    await expect(page.locator("[data-ecran=\"FENPopup_FiltreApports\"]")).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/recapitulatif-des-apports");
    const ecran = page.locator("[data-ecran=\"FEN_RecapApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDCONTRAT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
