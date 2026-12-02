import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste de comptes » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Factures d'achat › Liste de comptes", { tag: ["@page-liste-de-comptes"] }, () => {
  // CONSULTE est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Consultation — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consultation", exact: true }).click();
    await expect(page.locator("[data-page=\"compte-fiche\"]").first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    await expect(page.locator("[data-page=\"compte-fiche\"]").first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R142", { tag: ["@depend-appelant", "@regle-COM-R142"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R143", { tag: ["@depend-appelant", "@regle-COM-R143"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R144", { tag: ["@depend-appelant", "@regle-COM-R144"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R145", { tag: ["@depend-appelant", "@regle-COM-R145"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R146", { tag: ["@depend-appelant", "@regle-COM-R146"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R147", { tag: ["@depend-appelant", "@regle-COM-R147"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R148", { tag: ["@depend-appelant", "@regle-COM-R148"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R149", { tag: ["@depend-appelant", "@regle-COM-R149"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R150", { tag: ["@depend-appelant", "@regle-COM-R150"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R151", { tag: ["@depend-appelant", "@regle-COM-R151"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R163", { tag: ["@depend-appelant", "@regle-COM-R163"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : Problèmes grave lors d'un débloquage d'enregistrement sur le fichier …, code erreur : …. Deuxième tentative.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle COM-R164", { tag: ["@depend-appelant", "@regle-COM-R164"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : Problèmes grave lors d'un débloquage d'enregistrement sur le fichier …, code erreur : …. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icones.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression sNomFic.
    // Écriture attendue : suppression DF_COMPTE_SOCIETE.
  });

  test("Supprimer (Suppr) — règle FAC-R6", { tag: ["@regle-FAC-R6"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R165", { tag: ["@depend-appelant", "@regle-COM-R165"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R166", { tag: ["@depend-appelant", "@regle-COM-R166"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R167", { tag: ["@depend-appelant", "@regle-COM-R167"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R168", { tag: ["@depend-appelant", "@regle-COM-R168"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R169", { tag: ["@depend-appelant", "@regle-COM-R169"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R170", { tag: ["@depend-appelant", "@regle-COM-R170"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R171", { tag: ["@depend-appelant", "@regle-COM-R171"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R172", { tag: ["@depend-appelant", "@regle-COM-R172"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R173", { tag: ["@depend-appelant", "@regle-COM-R173"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R174", { tag: ["@depend-appelant", "@regle-COM-R174"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // NOUVEAU est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.locator("[data-page=\"compte-fiche\"]").first()).toBeVisible();
  });

  test("Synchronisation — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification req_bannette.
    // Écriture attendue : création DF_BANNETTE.
    // Écriture attendue : création DF_BANNETTE_SOCIETE.
  });

  test("Synchronisation — règle COM-R175", { tag: ["@depend-appelant", "@regle-COM-R175"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    // Message attendu : Veuillez associer votre profil à un compte de cette société ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Synchronisation — règle COM-R176", { tag: ["@depend-appelant", "@regle-COM-R176"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    await expect(page.getByText("Aucun compte n’a été créé pour cette société.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Synchronisation — règle COM-R178", { tag: ["@depend-appelant", "@regle-COM-R178"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    await expect(page.getByText("405 Requête refusée par Bee-Fact", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Synchronisation — règle COM-R179", { tag: ["@depend-appelant", "@regle-COM-R179"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    await expect(page.getByText("429 Dépassement du nombre de requêtes envoyées par minute", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Synchronisation — règle COM-R180", { tag: ["@depend-appelant", "@regle-COM-R180"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Synchronisation", exact: true }).click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-page=\"liste-de-comptes\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Nom" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
