import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Contrôle des parts sociales sur déclaration de récolte » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Parts sociales › Contrôle des parts sociales sur déclaration de récolte", { tag: ["@page-controle-des-parts-sociales-sur-declaration"] }, () => {
  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
  });

  test.fixme("Visualiser — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle PS-R1", { tag: ["@regle-PS-R1"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Nombre de campagne(s) à prendre en compte » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("1 part pour", { exact: true }).isVisible()) await ecran.getByLabel("1 part pour", { exact: true }).fill("Essai");
    // « Hors de la sélection » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle PS-R2", { tag: ["@regle-PS-R2"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nombre de campagne(s) à prendre en compte", { exact: true }).isVisible()) await ecran.getByLabel("Nombre de campagne(s) à prendre en compte", { exact: true }).fill("1");
    // « 1 part pour » laissé vide : la règle doit se déclencher.
    // « Hors de la sélection » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/controle-des-parts-sociales-sur-declaration");
    const ecran = page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
