import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Popup Combo Selection Multiple jeton » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Popup Combo Selection Multiple jeton", { tag: ["@page-combo-selection-multiple-jeton"] }, () => {
  test("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/combo-selection-multiple-jeton");
    const ecran = page.locator("[data-page=\"combo-selection-multiple-jeton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/combo-selection-multiple-jeton");
    const ecran = page.locator("[data-page=\"combo-selection-multiple-jeton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
