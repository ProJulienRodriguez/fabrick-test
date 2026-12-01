import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des fournisseurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Liste des fournisseurs", { tag: ["@page-liste-des-fournisseurs-2"] }, () => {
  test("Annuler (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-fournisseurs-2");
    const ecran = page.locator("[data-page=\"liste-des-fournisseurs-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (Entrée) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-fournisseurs-2");
    const ecran = page.locator("[data-page=\"liste-des-fournisseurs-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (Entrée)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
