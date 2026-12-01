import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liens internet » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Courriers et liens › Liens internet", { tag: ["@page-liens-internet"] }, () => {
  test("Ouvrir le lien choisi — cas nominal", async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ouvrir le lien choisi", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // Ligne « Portail des déclarations douanières » (LIEN_INTERNET, module referentiel) : jeu d'essai SQL du lot avec une
  // base ; en mémoire, amorcée par referentiel (consigne de l'équipe). Étiquette à retirer à la livraison de cet amorçage.
  test("Liens internet : — cas nominal", { tag: ["@attend-L0", "@attend-referentiel"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Portail des déclarations douanières", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Liens internet : — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Gérer les liens internet", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-liens-internets\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Liens internet : — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Gérer les liens internet", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Liens internet : — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Gérer les liens internet", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Liens internet : — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-page=\"liens-internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Gérer les liens internet", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
