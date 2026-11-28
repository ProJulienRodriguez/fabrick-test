import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Saisie_Texte (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] Fen_Saisie_Texte (« Saisie de texte »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-ecran=\"Fen_Saisie_Texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-ecran=\"Fen_Saisie_Texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-ecran=\"Fen_Saisie_Texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-ecran=\"Fen_Saisie_Texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/saisie-de-texte");
    const ecran = page.locator("[data-ecran=\"Fen_Saisie_Texte\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
