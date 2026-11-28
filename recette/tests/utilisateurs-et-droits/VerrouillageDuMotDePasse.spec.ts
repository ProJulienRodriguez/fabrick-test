import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_Verrouiller_MDP (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L12 — Utilisateurs et droits] FEN_Verrouiller_MDP (« Verrouillage du mot de passe »)", () => {
  test("Verrouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"FEN_Verrouiller_MDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Verrouiller").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Verrouiller — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"FEN_Verrouiller_MDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Verrouiller").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Terminer — cas nominal", async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"FEN_Verrouiller_MDP\"]");
    await expect(ecran.first()).toBeVisible();
    // BTN_terminer est sur le plan 2 de la fenêtre d'origine : Verrouiller l'affiche d'abord.
    await ecran.getByTestId("Verrouiller").first().click();
    await ecran.getByTestId("BTN_terminer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Renouveler le verrouillage — cas nominal", async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"FEN_Verrouiller_MDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_renouveller").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
  });
});
