import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L10 — Déclarations de récolte et SV8] TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE (« Déclaration de récolte / SV8 »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/declaration-de-recolte-sv8");
    const ecran = page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/declaration-de-recolte-sv8");
    const ecran = page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/declaration-de-recolte-sv8");
    const ecran = page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/declaration-de-recolte-sv8");
    const ecran = page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/declaration-de-recolte-sv8");
    const ecran = page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
