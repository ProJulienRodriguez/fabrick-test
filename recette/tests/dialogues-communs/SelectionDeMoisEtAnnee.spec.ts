import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Selection_AAAAMM (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] Fen_Selection_AAAAMM (« Sélection de Mois et Année »)", () => {
  test("Sortir (Echap) — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-ecran=\"Fen_DRMDepot\"]").getByTestId("Btn_Calendrier").click();
    const ecran = page.locator("[data-ecran=\"Fen_Selection_AAAAMM\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("QUITT").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-ecran=\"Fen_DRMDepot\"]").getByTestId("Btn_Calendrier").click();
    const ecran = page.locator("[data-ecran=\"Fen_Selection_AAAAMM\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — règle Fen_Selection_AAAAMM/Btn_Validation.Clic/R1 : ListeSelect(Cmb_Mois) < 1", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-ecran=\"Fen_DRMDepot\"]").getByTestId("Btn_Calendrier").click();
    const ecran = page.locator("[data-ecran=\"Fen_Selection_AAAAMM\"]");
    await expect(ecran.first()).toBeVisible();
    // Cmb_Mois laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_ANNEE").isVisible()) await ecran.getByTestId("SAI_ANNEE").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Fen_Selection_AAAAMM/Btn_Validation.Clic/R2 : SAI_ANNEE = 0", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-ecran=\"Fen_DRMDepot\"]").getByTestId("Btn_Calendrier").click();
    const ecran = page.locator("[data-ecran=\"Fen_Selection_AAAAMM\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("Cmb_Mois").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Mois").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // SAI_ANNEE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Validation").click();
    await expect(ecran.first()).toBeVisible();
  });
});
