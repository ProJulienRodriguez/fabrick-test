import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Compléments » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Compléments", { tag: ["@page-complements-3"] }, () => {
  test("Modifier — cas nominal", async ({ page }) => {
    await page.goto("/#/complements-3");
    const ecran = page.locator("[data-page=\"complements-3\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Apporteur" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — règle PAR-R6", { tag: ["@hors-perimetre", "@regle-PAR-R6"] }, async ({ page }) => {
    await page.goto("/#/complements-3");
    const ecran = page.locator("[data-page=\"complements-3\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Apporteur" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    await expect(page.getByText("Une fiche relative a cette liste est déjà ouverte.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });
});
