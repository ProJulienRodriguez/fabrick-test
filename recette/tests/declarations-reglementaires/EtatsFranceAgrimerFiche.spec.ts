import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_ETAT_FRAGRIMER_ENTETE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L3 — Déclarations réglementaires] Fiche_ETAT_FRAGRIMER_ENTETE (« Fiche_ETAT_FRAGRIMER_ENTETE »)", () => {
  test("Sélection sur apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTS\"]")).toBeVisible();
  });

  test("Sélection sur produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_PRODUITS\"]")).toBeVisible();
  });

  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
  });

  test("Recalcul — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Recalcul").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ETAT_FRAGRIMER_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDETAT_FRAGRIMER_DETAIL").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
