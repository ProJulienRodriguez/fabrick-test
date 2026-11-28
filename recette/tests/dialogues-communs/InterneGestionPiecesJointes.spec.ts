import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Interne_Gestion_Pieces_Jointes (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] Fen_Interne_Gestion_Pieces_Jointes (« Fen_Interne_Gestion_Pieces_Jointes »)", () => {
  test("Ajouter — cas nominal", async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-ecran=\"Fen_Interne_Gestion_Pieces_Jointes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — règle Fen_Interne_Gestion_Pieces_Jointes/Ajouter_Piece_Jointe/R1 : PAS (Majuscule(sFichier) [= Majuscule(Fonctions_Internes.sCheminRacine_Pieces_Jointes))", async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-ecran=\"Fen_Interne_Gestion_Pieces_Jointes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Les pièces jointes doivent être sélectionnées dans : [Fonctions_Internes.sCheminRacine_Pieces_Jointes].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-ecran=\"Fen_Interne_Gestion_Pieces_Jointes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Chemin_Partiel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Enlever").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir pièce jointe — cas nominal", async ({ page }) => {
    await page.goto("/#/interne-gestion-pieces-jointes");
    const ecran = page.locator("[data-ecran=\"Fen_Interne_Gestion_Pieces_Jointes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Chemin_Partiel").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Voir").click();
    await expect(ecran.first()).toBeVisible();
  });
});
