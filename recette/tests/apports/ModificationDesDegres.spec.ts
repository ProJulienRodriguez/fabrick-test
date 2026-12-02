import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Modification des degrés » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Modification des degrés", { tag: ["@page-modification-des-degres"] }, () => {
  test("Appliquer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByRole("checkbox", { name: "Masquer les apports ayant un degré", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer les apports ayant un degré", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Masquer les apports analysés", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer les apports analysés", exact: true }).check();
    if (await ecran.getByLabel("Appliquer le degré ci-contre à tous les éléments sélectionnés de la table", { exact: true }).isVisible()) await ecran.getByLabel("Appliquer le degré ci-contre à tous les éléments sélectionnés de la table", { exact: true }).fill("Essai");
    // « Tous » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Appliquer le degré à la sélection", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification APPORTS.
  });

  test("Appliquer — règle APP-R50", { tag: ["@regle-APP-R50"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Appliquer le degré à la sélection", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Appliquer — règle COM-R6", { tag: ["@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Appliquer le degré à la sélection", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-page=\"modification-des-degres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
