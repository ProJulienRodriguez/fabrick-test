import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_SOCIETE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fiche_SOCIETE (« Société »)", () => {
  test("IMG_Logo — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("IMG_Logo").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnAjouterImage").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnEnleverImage").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("E-mail : — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Lien").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Paramétrage facturation électronique — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_config_DematFacture").click();
    await expect(page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]")).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-ecran=\"Fiche_SOCIETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
