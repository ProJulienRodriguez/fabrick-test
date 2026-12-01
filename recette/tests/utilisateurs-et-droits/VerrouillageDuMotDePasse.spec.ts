import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Verrouillage du mot de passe » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Utilisateurs et droits › Verrouillage du mot de passe", { tag: ["@page-verrouillage-du-mot-de-passe"] }, () => {
  test("Verrouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"verrouillage-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Verrouiller", exact: true }).click();
    // Demande_Autorisation (Gestion_Niveau_Securite.wdg) pose la question « Mot de passe : » ; « Annuler »
    // (CAS 2) rend faux, et renouveller_verrou ferme alors l'écran (SINON Ferme()).
    await page.getByRole("dialog").getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
  });

  test("Verrouiller — règle COM-R6", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"verrouillage-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Verrouiller", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Terminer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"verrouillage-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    // « Terminer » est affiché avec le verrouillage en cours ; « Verrouiller » d'abord ouvrirait la
    // demande de mot de passe, qui le masque.
    await ecran.getByRole("button", { name: "Terminer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Renouveler le verrouillage — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/verrouillage-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"verrouillage-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Renouveler le verrouillage", exact: true }).click();
    // renouveller_verrou repose la question « Mot de passe : » ; « Annuler » ferme l'écran (SINON Ferme()).
    await page.getByRole("dialog").getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
  });
});
