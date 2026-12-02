import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Compte (fiche) » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Factures d'achat › Compte (fiche)", { tag: ["@page-compte-fiche"] }, () => {
  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle FAC-R1", { tag: ["@regle-FAC-R1"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : Mode d'appel de fenêtre incorrect: ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R141", { tag: ["@depend-appelant", "@regle-COM-R141"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R142", { tag: ["@depend-appelant", "@regle-COM-R142"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R143", { tag: ["@depend-appelant", "@regle-COM-R143"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R144", { tag: ["@depend-appelant", "@regle-COM-R144"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R145", { tag: ["@depend-appelant", "@regle-COM-R145"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R146", { tag: ["@depend-appelant", "@regle-COM-R146"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R147", { tag: ["@depend-appelant", "@regle-COM-R147"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R148", { tag: ["@depend-appelant", "@regle-COM-R148"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R149", { tag: ["@depend-appelant", "@regle-COM-R149"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R150", { tag: ["@depend-appelant", "@regle-COM-R150"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R151", { tag: ["@depend-appelant", "@regle-COM-R151"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier...", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("ANNULE — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (Entrée) — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Identifiant", { exact: true }).isVisible()) await ecran.getByLabel("Identifiant", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Secret", { exact: true }).isVisible()) await ecran.getByLabel("Secret", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("IP publique", { exact: true }).isVisible()) await ecran.getByLabel("IP publique", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "OK (Entrée)", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création DF_COMPTE.
    // Écriture attendue : création DF_COMPTE_SOCIETE.
    // Écriture attendue : modification sNomFic.
    // Écriture attendue : suppression DF_USER.
    // Écriture attendue : création DF_USER.
    // Écriture attendue : modification DF_USER.
  });

  test("Contrôle de validité de compte — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R152", { tag: ["@depend-appelant", "@regle-COM-R152"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R153", { tag: ["@depend-appelant", "@regle-COM-R153"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R154", { tag: ["@depend-appelant", "@regle-COM-R154"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R155", { tag: ["@depend-appelant", "@regle-COM-R155"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R156", { tag: ["@depend-appelant", "@regle-COM-R156"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R157", { tag: ["@depend-appelant", "@regle-COM-R157"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R158", { tag: ["@depend-appelant", "@regle-COM-R158"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R159", { tag: ["@depend-appelant", "@regle-COM-R159"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R160", { tag: ["@depend-appelant", "@regle-COM-R160"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R161", { tag: ["@depend-appelant", "@regle-COM-R161"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle COM-R162", { tag: ["@depend-appelant", "@regle-COM-R162"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-page=\"compte-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Login" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle de validité de compte", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
