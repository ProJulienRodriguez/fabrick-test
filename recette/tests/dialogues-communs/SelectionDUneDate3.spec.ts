import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Sélection d'une date » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Sélection d'une date", { tag: ["@page-selection-d-une-date-3"] }, () => {
  test("ImgJour — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-d-une-date-3");
    const ecran = page.locator("[data-page=\"selection-d-une-date-3\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "ImgJour", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-d-une-date-3");
    const ecran = page.locator("[data-page=\"selection-d-une-date-3\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-d-une-date-3");
    const ecran = page.locator("[data-page=\"selection-d-une-date-3\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
