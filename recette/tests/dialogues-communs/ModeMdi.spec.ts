import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine PopupFenModeMDI (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] PopupFenModeMDI (« PopupFenModeMDI »)", () => {
  test("Mosaïque horizontale — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnMosaiqueHorizontale").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Mosaïque verticale — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnMosaiqueVerticale").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Réorganiser les icônes — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnReorganiserICone").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Icônise tout — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnIconiseTout").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Restaure tout — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnRestaureTout").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Fermer tout — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnFermeTout").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Button — cas nominal", async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-ecran=\"PopupFenModeMDI\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    await expect(ecran.first()).toBeHidden();
  });
});
