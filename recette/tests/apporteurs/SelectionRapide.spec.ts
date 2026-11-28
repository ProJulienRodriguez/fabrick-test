import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_SR_Apporteurs (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L5 — Apporteurs] Fen_SR_Apporteurs (« Sélection rapide %1 »)", () => {
  test("Sélection sur apporteurs — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
  });

  test("Sélection historique parts sociales — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_PARTS_HISTORIQUE_MVT\"]")).toBeVisible();
  });

  test("Sélection apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTS\"]")).toBeVisible();
  });

  test("Sélection RIB — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_CCCAVET4\"]")).toBeVisible();
  });

  test("Simulation — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Simulation").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
  });

  test("Valider — règle Fen_SR_Apporteurs/Applique_Filtre_A_Liste/R1 : PAS (sFiltre <> \"\")", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun enregistrement ne correspond à cette sélection.", { exact: false }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
