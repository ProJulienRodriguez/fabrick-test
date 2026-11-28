import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_CCCAVET4 (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L5 — Apporteurs] Fiche_CCCAVET4 (« Fiche RIB/IBAN »)", () => {
  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    const ecran = page.locator("[data-ecran=\"Fiche_CCCAVET4\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
