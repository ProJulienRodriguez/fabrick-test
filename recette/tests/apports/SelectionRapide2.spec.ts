import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_SR_Apports (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] Fen_SR_Apports (« Sélection rapide %1 »)", () => {
  test("Sélection apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
  });

  test("Sélection site d'apport — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]")).toBeVisible();
  });

  test("Sélection Distillerie de l'apporteur — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]")).toBeVisible();
  });

  test("Simulation — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Simulation").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
  });

  test("Valider — règle Fen_SR_Apports/Applique_Filtre_A_Liste/R1 : PAS (sFiltre <> \"\")", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun enregistrement ne correspond à cette sélection.", { exact: false }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-ecran=\"Fen_SR_Apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
