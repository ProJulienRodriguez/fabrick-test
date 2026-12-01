import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Tables liées » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Tables liées", { tag: ["@page-tables-liees"] }, () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/tables-liees");
    const ecran = page.locator("[data-page=\"tables-liees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "ID primaire" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/tables-liees");
    const ecran = page.locator("[data-page=\"tables-liees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "ID primaire" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
