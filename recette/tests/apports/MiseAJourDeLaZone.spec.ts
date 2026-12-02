import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Mise à jour de la zone viticole sur les apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Mise à jour de la zone viticole sur les apports", { tag: ["@page-mise-a-jour-de-la-zone"] }, () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Nouvelle zone viticole » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider la nouvelle zone", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Écriture attendue : modification apports.
  });

  test("Valider — règle APP-R7", { tag: ["@regle-APP-R7"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la nouvelle zone", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle APP-R8", { tag: ["@regle-APP-R8"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Nouvelle zone viticole » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Il faut sélectionner une zone viticole", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R9", { tag: ["@regle-APP-R9"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Nouvelle zone viticole » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Impossible de mettre la nouvelle zone viticole sur l'apport … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-page=\"mise-a-jour-de-la-zone\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
