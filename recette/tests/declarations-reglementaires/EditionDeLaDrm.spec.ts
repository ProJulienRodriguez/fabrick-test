import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Edition de la DRM » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations réglementaires › Edition de la DRM", { tag: ["@page-edition-de-la-drm"] }, () => {
  test("Actualiser (F5) — cas nominal", { tag: ["@attend-L2", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Mois : » : choisir une valeur dans la liste.
    // « Non détaillée » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre :", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).check();
    // « Site apporteur : » : choisir une valeur dans la liste.
    // « Sous entrepositaire : » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).check();
    // « Format d'impression : » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au :", { exact: true }).isVisible()) await ecran.getByLabel("au :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Année :", { exact: true }).isVisible()) await ecran.getByLabel("Année :", { exact: true }).fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Actualiser (F5)", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification OPERATIONS_ENTETES.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression DRM_COMPTEURS_ALCOOL_MENSUEL.
    // Écriture attendue : création DRM_COMPTEURS_ALCOOL_MENSUEL.
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser (F5) — règle COM-R273", { tag: ["@depend-appelant", "@regle-COM-R273"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur :", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur :", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser (F5)", exact: true }).click();
    await expect(page.getByText("Année mois de DRM non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle COM-R274", { tag: ["@depend-appelant", "@regle-COM-R274"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Mois : » : choisir une valeur dans la liste.
    // « Non détaillée » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre :", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).check();
    // « Site apporteur : » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire : » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).check();
    // « Format d'impression : » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au :", { exact: true }).isVisible()) await ecran.getByLabel("au :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Année :", { exact: true }).isVisible()) await ecran.getByLabel("Année :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Actualiser (F5)", exact: true }).click();
    await expect(page.getByText("Site de distillerie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle COM-R275", { tag: ["@depend-appelant", "@regle-COM-R275"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Mois : » : choisir une valeur dans la liste.
    // « Non détaillée » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre :", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).check();
    // « Site apporteur : » laissé vide : la règle doit se déclencher.
    // « Sous entrepositaire : » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).check();
    // « Format d'impression : » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au :", { exact: true }).isVisible()) await ecran.getByLabel("au :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Année :", { exact: true }).isVisible()) await ecran.getByLabel("Année :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Actualiser (F5)", exact: true }).click();
    await expect(page.getByText("Site de distillerie sans recette douane", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle COM-R276", { tag: ["@depend-appelant", "@regle-COM-R276"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Site apporteur :", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site apporteur :", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser (F5)", exact: true }).click();
    // Message attendu : D.R.M de … … déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Editer — cas nominal", { tag: ["@attend-L2", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Mois : » : choisir une valeur dans la liste.
    // « Non détaillée » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre :", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer unité", exact: true }).check();
    // « Site apporteur : » : choisir une valeur dans la liste.
    // « Sous entrepositaire : » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Masquer", exact: true }).check();
    // « Format d'impression : » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre (DAA/DSA/DCA) du :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au :", { exact: true }).isVisible()) await ecran.getByLabel("au :", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Année :", { exact: true }).isVisible()) await ecran.getByLabel("Année :", { exact: true }).fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Éditer la DRM", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification OPERATIONS_ENTETES.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression DRM_COMPTEURS_ALCOOL_MENSUEL.
    // Écriture attendue : création DRM_COMPTEURS_ALCOOL_MENSUEL.
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-page=\"edition-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
