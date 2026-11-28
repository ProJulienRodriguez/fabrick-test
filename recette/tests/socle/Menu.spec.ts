import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_menu (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] FEN_menu (« Fen_menu »)", () => {
  test("Ouvre liste comptes — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-ecran=\"FEN_menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Ouvre_liste_comptes").click();
    await expect(page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]")).toBeVisible();
  });

  test("Affiche PF Tiers — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-ecran=\"FEN_menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Affiche_PF_Tiers").click();
    await expect(page.locator("[data-ecran=\"FENANNU_Liste_Adress\"]")).toBeVisible();
  });

  test("Traitement factures d'achat — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/menu");
    const ecran = page.locator("[data-ecran=\"FEN_menu\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Traitement_Facture_Achat").click();
    await expect(page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]")).toBeVisible();
  });
});
