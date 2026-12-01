import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Compilation annuelle des expéditions d'alcool FranceAgrimer » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations réglementaires › Compilation annuelle des expéditions d'alcool FranceAgrimer", { tag: ["@page-compilation-annuelle-des-expeditions-d-alcool"] }, () => {
  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/compilation-annuelle-des-expeditions-d-alcool");
    const ecran = page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
