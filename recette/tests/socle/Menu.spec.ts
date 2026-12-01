import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Menu de la facturation électronique » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Menu de la facturation électronique", { tag: ["@page-menu"] }, () => {
  test("Ouvre liste comptes — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-page=\"menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ouvre liste comptes", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-de-comptes\"]").first()).toBeVisible();
  });

  test("Affiche PF Tiers — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-page=\"menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Affiche PF Tiers", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-adresse-electronique-de-facturation\"]").first()).toBeVisible();
  });

  test("Traitement factures d'achat — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-page=\"menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Traitement factures d'achat", exact: true }).click();
    await expect(page.locator("[data-page=\"traitement-factures-d-achat\"]").first()).toBeVisible();
  });
});
