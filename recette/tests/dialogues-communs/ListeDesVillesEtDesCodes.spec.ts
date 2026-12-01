import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des villes et des codes postaux » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Liste des villes et des codes postaux", { tag: ["@page-liste-des-villes-et-des-codes"] }, () => {
  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-villes-et-des-codes");
    const ecran = page.locator("[data-page=\"liste-des-villes-et-des-codes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "CP" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // BtnValider est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-villes-et-des-codes");
    const ecran = page.locator("[data-page=\"liste-des-villes-et-des-codes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "CP" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
