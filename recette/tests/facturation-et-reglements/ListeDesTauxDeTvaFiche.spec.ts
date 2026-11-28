import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_TVA_TAUX (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L8 — Facturation et règlements] Fiche_TVA_TAUX (« Fiche taux de TVA »)", () => {
  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-taux-de-tva");
    await page.locator("[data-ecran=\"Table_TVA_TAUX\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_TVA_TAUX\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
