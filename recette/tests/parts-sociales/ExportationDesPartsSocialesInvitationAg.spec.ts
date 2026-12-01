import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Exportation des parts sociales Invitation AG » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Parts sociales › Exportation des parts sociales Invitation AG", { tag: ["@page-exportation-des-parts-sociales-invitation-ag"] }, () => {
  test.fixme("Visualiser — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle COM-R3", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle COM-R4", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/exportation-des-parts-sociales-invitation-ag");
    const ecran = page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
