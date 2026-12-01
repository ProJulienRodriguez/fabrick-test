import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Saisie de texte » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Saisie de texte", { tag: ["@page-saisie-de-texte"] }, () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-page=\"saisie-de-texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-page=\"saisie-de-texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-page=\"saisie-de-texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-page=\"saisie-de-texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-page=\"saisie-de-texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
