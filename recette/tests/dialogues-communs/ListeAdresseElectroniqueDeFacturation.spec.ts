import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste Adresse electronique de facturation » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Liste Adresse electronique de facturation", { tag: ["@page-liste-adresse-electronique-de-facturation"] }, () => {
  test("Sortir (Echap) — cas nominal", { tag: ["@attend-apporteurs", "@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("button", { name: "@ATGP", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-adresse-electronique-de-facturation\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant de l'adresse" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK — cas nominal", { tag: ["@attend-apporteurs", "@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("button", { name: "@ATGP", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-adresse-electronique-de-facturation\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
