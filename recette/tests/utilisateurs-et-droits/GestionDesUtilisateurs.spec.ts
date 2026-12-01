import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Gestion des utilisateurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Utilisateurs et droits › Gestion des utilisateurs", { tag: ["@page-gestion-des-utilisateurs"] }, () => {
  test("Gestion des groupes — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Gestion des groupes", exact: true }).click();
    await expect(page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]").first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Nouvel utilisateur — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    await expect(page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]").first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer l'utilisateur", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression Utilisateur.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle COM-R313", { tag: ["@attend-L19", "@attend-connexion", "@depend-appelant", "@regle-COM-R313"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer l'utilisateur", exact: true }).click();
    await expect(page.getByText("L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle COM-R314", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R314"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer l'utilisateur", exact: true }).click();
    await expect(page.getByText("Le composant GPW n'a pas été initialisé avec InitialisationComposant(...)", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle COM-R315", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R315"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Utilisateur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer l'utilisateur", exact: true }).click();
    // Message attendu : Echec d'initialisation du composant GWP : Impossible de changer la connexion courante.….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
