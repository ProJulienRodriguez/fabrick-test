import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Liste_Complements_Libre (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fen_Liste_Complements_Libre (« Compléments »)", () => {
  test("Modifier — cas nominal", async ({ page }) => {
    await page.goto("/#/complements-3");
    const ecran = page.locator("[data-ecran=\"Fen_Liste_Complements_Libre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("ID").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — règle Fen_Liste_Complements_Libre/Modifier/R1 : sEnregistrement_Selectionnes <> \"\" ET PAS (FenEtat(sFenetreModif) = Inexistant) ET Dialogue(\"Une fiche relative a cette liste est déjà ouverte.\") = 2", async ({ page }) => {
    await page.goto("/#/complements-3");
    const ecran = page.locator("[data-ecran=\"Fen_Liste_Complements_Libre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("ID").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    await expect(page.getByText("Une fiche relative a cette liste est déjà ouverte.", { exact: false }).first()).toBeVisible();
  });
});
