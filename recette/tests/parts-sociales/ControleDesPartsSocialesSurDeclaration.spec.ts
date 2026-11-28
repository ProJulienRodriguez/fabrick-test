import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Parts_Controle_Sur_DR (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L11 — Parts sociales] Fen_Parts_Controle_Sur_DR (« Contrôle des parts sociales sur déclaration de récolte »)", () => {
  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
  });

  // Sans objet : Btn_Voir n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Visualiser — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Voir").click();
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Parts_Controle_Sur_DR/RAD_AFFICHE/R1 : Sai_Nombre_Recolte = 0", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sai_Nombre_Recolte laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_Part_Pour_Volume").isVisible()) await ecran.getByTestId("Sai_Part_Pour_Volume").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Voir").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Parts_Controle_Sur_DR/RAD_AFFICHE/R2 : Sai_Part_Pour_Volume = 0", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Nombre_Recolte").isVisible()) await ecran.getByTestId("Sai_Nombre_Recolte").fill("1");
    // Sai_Part_Pour_Volume laissé vide : la règle doit se déclencher.
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Voir").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
