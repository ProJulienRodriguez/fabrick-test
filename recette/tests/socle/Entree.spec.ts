import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Entree (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] Fen_Entree (« Fen_Entree »)", () => {
  test("Bouton — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-ecran=\"Fen_Entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Bouton — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-ecran=\"Fen_Entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-ecran=\"Fen_Entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/entree");
    const ecran = page.locator("[data-ecran=\"Fen_Entree\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
