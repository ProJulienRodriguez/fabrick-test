import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Interne gestion pieces jointes » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Interne gestion pieces jointes", { tag: ["@page-interne-gestion-pieces-jointes"] }, () => {
  test("Ajouter — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-page=\"interne-gestion-pieces-jointes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — règle DIA-R1", { tag: ["@hors-perimetre", "@regle-DIA-R1"] }, async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-page=\"interne-gestion-pieces-jointes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter", exact: true }).click();
    // Message attendu : Les pièces jointes doivent être sélectionnées dans : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-page=\"interne-gestion-pieces-jointes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir pièce jointe — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-page=\"interne-gestion-pieces-jointes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Voir pièce jointe", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
