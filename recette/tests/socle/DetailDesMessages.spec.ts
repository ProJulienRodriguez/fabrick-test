import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_DetailFeux (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] Fen_DetailFeux (« Détail des messages »)", () => {
  test("BTN_DeVerouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DeVerouiller").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
  });

  test("BTN_DeVerouiller — règle Gestion_FeuxTricolores/Controle_Feux/R1 : :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon(\"Il y a des avertissements.\" + RC + \"Valider ?\") = Oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DeVerouiller").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("BTN_Verouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Verouiller").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
  });

  // BTN_Fermer est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Verrouiller Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_VerouillerTous").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
  });

  test("Déverrouiller tous — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Déverouiller_tous").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
  });

  // BTN_Valider est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Valider").click();
    await expect(ecran.first()).toBeHidden();
  });

  // BTN_Annuler est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-ecran=\"Fen_DetailFeux\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Col_Cle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });
});
