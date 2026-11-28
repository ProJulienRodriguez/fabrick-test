import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Complements_Saisie (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] Fen_Complements_Saisie (« Fen_Complements_Saisie »)", () => {
  // BTN_Complements est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Compléments : — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/complements-saisie");
    const ecran = page.locator("[data-ecran=\"Fen_Complements_Saisie\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Complements").click();
    await expect(page.locator("[data-ecran=\"Fen_Complements\"]")).toBeVisible();
  });
});
