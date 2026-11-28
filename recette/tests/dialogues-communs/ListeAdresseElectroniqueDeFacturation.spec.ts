import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENANNU_Liste_Adress (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] FENANNU_Liste_Adress (« Liste Adresse electronique de facturation »)", () => {
  test("Sortir (Echap) — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("btn_AEF").click();
    const ecran = page.locator("[data-ecran=\"FENANNU_Liste_Adress\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDDF_COMPTE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("FERMER").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-ecran=\"Fiche_APPORTEURS\"]").getByTestId("btn_AEF").click();
    const ecran = page.locator("[data-ecran=\"FENANNU_Liste_Adress\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    await expect(ecran.first()).toBeHidden();
  });
});
