import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_Superviseur (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L12 — Utilisateurs et droits] FEN_Superviseur (« Administration des utilisateurs »)", () => {
  test("Paramétrer les utilisateurs — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_Superviseur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_GererUtilisateur").click();
    await expect(page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]")).toBeVisible();
  });

  test("Accéder au logiciel — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_Superviseur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_AccederLogiciel").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Quitter — cas nominal", async ({ page }) => {
    await page.goto("/#/administration-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_Superviseur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Quitter").click();
    await expect(ecran.first()).toBeHidden();
  });
});
