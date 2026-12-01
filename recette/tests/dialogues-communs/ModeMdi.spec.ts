import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « PopupFenModeMDI » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › PopupFenModeMDI", { tag: ["@page-mode-mdi"] }, () => {
  test("Mosaïque horizontale — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Mosaïque horizontale", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Mosaïque verticale — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Mosaïque verticale", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Réorganiser les icônes — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Réorganiser les icônes", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Icônise tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Icônise tout", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Restaure tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Restaure tout", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Fermer tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer tout", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Button — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/mode-mdi");
    const ecran = page.locator("[data-page=\"mode-mdi\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
