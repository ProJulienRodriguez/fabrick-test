import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENACHAT_Liste_Fournisseurs (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] FENACHAT_Liste_Fournisseurs (« Liste des fournisseurs »)", () => {
  test("Annuler (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-fournisseurs-2");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Liste_Fournisseurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("RAISONSOCIALE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("FERMER").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (Entrée) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-fournisseurs-2");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Liste_Fournisseurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("RAISONSOCIALE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("VALIDE").click();
    await expect(ecran.first()).toBeHidden();
  });
});
