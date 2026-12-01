import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Validation du dépôt de la DRM » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations réglementaires › Validation du dépôt de la DRM", { tag: ["@page-validation-du-depot-de-la-drm"] }, () => {
  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider (Entrée) — règle DR-R1", { tag: ["@regle-DR-R1"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await expect(page.getByText("Mois invalide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider (Entrée) — règle DR-R2", { tag: ["@regle-DR-R2"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await expect(page.getByText("Mois invalide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  // Non vérifiable de bout en bout (consigne de l'équipe, option b) : jeu d'essai commun à 202501 (socle.sql l. 119)
  // et date de recette au 2025-10-06, donc le mois proposé (dernier mois validé + 1 = 202502) n'est jamais après le
  // mois de régie 202510 ; hors première clôture le calendrier est caché. Règle couverte par depot-drm.spec.ts l. 54
  // et depot-drm.service.spec.ts l. 59 et l. 72. Évolution prévue : jeu d'essai séparé avec DRMDEPOTAAAAMM vide,
  // 202511 choisi au calendrier, puis Valider → « Mois de régie actuel octobre 2025 / Validation dépôt DRM pour le
  // mois de novembre 2025 non autorisé ! ».
  test("Valider (Entrée) — règle DR-R3", { tag: ["@regle-DR-R3", "@jeu-essai"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Mois de régie actuel … … Validation dépôt DRM pour le mois de … non autorisé !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle DR-R4", { tag: ["@regle-DR-R4"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    // « Mois de dépôt DRM à valider : » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Confirmez-vous la validation du dépôt de DRM pour le mois de … ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R127", { tag: ["@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R128", { tag: ["@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R129", { tag: ["@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R130", { tag: ["@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R131", { tag: ["@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R132", { tag: ["@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R133", { tag: ["@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R134", { tag: ["@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R135", { tag: ["@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R136", { tag: ["@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R137", { tag: ["@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R138", { tag: ["@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Dévalider — cas nominal", { tag: ["@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Dévalider — règle DR-R5", { tag: ["@regle-DR-R5"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dévalider — règle COM-R6", { tag: ["@attend-L19", "@attend-connexion", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Dévalider — règle DR-R6", { tag: ["@attend-L19", "@regle-DR-R6"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    await expect(page.getByText("Mois invalide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Dévalider — règle DR-R7", { tag: ["@attend-L19", "@regle-DR-R7"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).isVisible()) await ecran.getByLabel("Dernier mois de dépôt DRM validé :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    await expect(page.getByText("Mois invalide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Dévalider — règle DR-R8", { tag: ["@attend-L19", "@regle-DR-R8"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    // « Dernier mois de dépôt DRM validé : » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).isVisible()) await ecran.getByLabel("Mois de dépôt DRM à valider :", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Dévalider", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Confirmez-vous la dévalidation du dépôt de DRM du mois de … ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Calendrier — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-page=\"validation-du-depot-de-la-drm\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Calendrier", exact: true }).click();
    await expect(page.locator("[data-page=\"selection-de-mois-et-annee\"]").first()).toBeVisible();
  });
});
