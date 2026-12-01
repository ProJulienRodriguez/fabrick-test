import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Administration des utilisateurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Utilisateurs et droits › Administration des utilisateurs", { tag: ["@page-administration-des-utilisateurs"] }, () => {
  test("Paramétrer les utilisateurs — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-page=\"administration-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Paramétrer les utilisateurs", exact: true }).click();
    await expect(page.locator("[data-page=\"gestion-des-utilisateurs\"]").first()).toBeVisible();
  });

  test("Accéder au logiciel — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-page=\"administration-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Accéder au logiciel", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Quitter — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-page=\"administration-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
