import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Entrée » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Entrée", { tag: ["@page-entree"] }, () => {
  test("Bouton — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-page=\"entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ouvrir la sélection", exact: true }).click();
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Bouton — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-page=\"entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ouvrir la sélection", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-page=\"entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ouvrir la sélection", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-page=\"entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ouvrir la sélection", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
