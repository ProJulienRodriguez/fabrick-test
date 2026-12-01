import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche mouvement part sociale » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Parts sociales › Fiche mouvement part sociale", { tag: ["@page-liste-de-l-historique-des-parts-fiche"] }, () => {
  test("Bouton — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Choisir un libellé de mouvement", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-libelles-des-mouvements\"]").first()).toBeVisible();
  });

  test("Dévalider — cas nominal", { tag: ["@attend-L19", "@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Numéro d'ordre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'ordre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Campagne", { exact: true }).isVisible()) await ecran.getByLabel("Campagne", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Mouvement validé", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mouvement validé", exact: true }).check();
    if (await ecran.getByLabel("Numéro de folio", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de folio", { exact: true }).fill("Essai");
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Date mouvement" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Date mouvement" }) }).locator("tbody tr").fill("2026-01-01");
    // « Part » : choisir une valeur dans la liste.
    // « Mouvement » : choisir une valeur dans la liste.
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Débit" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Débit" }) }).locator("tbody tr").fill("1");
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Crédit" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Crédit" }) }).locator("tbody tr").fill("1");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code de l'apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Code de l'apporteur", { exact: true }).fill("Essai");
    // « Apporteur » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code de l'apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Code de l'apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : modification PARTS_HISTORIQUE_MVT.
  });

  test("Dévalider — règle COM-R6", { tag: ["@attend-L19", "@attend-connexion", "@depend-appelant", "@attend-L0", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-page=\"ecran-principal\"]").getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
