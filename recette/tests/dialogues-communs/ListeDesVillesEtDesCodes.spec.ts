import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FenCedex (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] FenCedex (« Liste des villes et des codes postaux »)", () => {
  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-villes-et-des-codes");
    const ecran = page.locator("[data-ecran=\"FenCedex\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodePostal").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnFermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  // BtnValider est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-villes-et-des-codes");
    const ecran = page.locator("[data-ecran=\"FenCedex\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodePostal").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnValider").click();
    await expect(ecran.first()).toBeHidden();
  });
});
