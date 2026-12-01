import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Connexion » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Connexion › Connexion", { tag: ["@page-connexion"] }, () => {
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("S'inscrire — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "S'inscrire", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Connexion avec ... — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Google", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Connexion avec ... — règle CON-R1", { tag: ["@hors-perimetre", "@regle-CON-R1"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Google", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle CON-R2", { tag: ["@hors-perimetre", "@regle-CON-R2"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Google", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle CON-R3", { tag: ["@hors-perimetre", "@regle-CON-R3"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Google", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle CON-R4", { tag: ["@hors-perimetre", "@regle-CON-R4"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Google", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — cas nominal (2)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Facebook", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Connexion avec ... — cas nominal (3)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Microsoft", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Connexion avec ... — cas nominal (4)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec Salesforce", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Connexion avec ... — cas nominal (5)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec OpenID Connect", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Connexion avec ... — cas nominal (6)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Connexion avec un autre fournisseur d'identité", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'information attendu.
  });

  test("Se connecter — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Identifiant", { exact: true }).isVisible()) await ecran.getByLabel("Identifiant", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).check();
    if (await ecran.getByLabel("Code d'authentification", { exact: true }).isVisible()) await ecran.getByLabel("Code d'authentification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code de vérification", { exact: true }).isVisible()) await ecran.getByLabel("Code de vérification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).isVisible()) await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ancien mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nouveau mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).check();
    // Complété : compte de recette de la connexion (RECETTE_COMPTE_*, lu dans l'environnement de la recette ;
    // DECISIONS.md, compte de recette dédié), à la place de la valeur d'exemple « Essai ».
    await ecran.getByLabel("Identifiant", { exact: true }).fill(process.env.RECETTE_COMPTE_LOGIN ?? "");
    await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill(process.env.RECETTE_COMPTE_MOT_DE_PASSE ?? "");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : création GPU_HistoMdp.
  });

  test("Se connecter — règle CON-R5", { tag: ["@regle-CON-R5"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Identifiant", { exact: true }).isVisible()) await ecran.getByLabel("Identifiant", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).check();
    if (await ecran.getByLabel("Code d'authentification", { exact: true }).isVisible()) await ecran.getByLabel("Code d'authentification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code de vérification", { exact: true }).isVisible()) await ecran.getByLabel("Code de vérification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).isVisible()) await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ancien mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nouveau mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill("Essai");
    // « Mot de passe » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).check();
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle CON-R6", { tag: ["@hors-perimetre", "@regle-CON-R6"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Se connecter — règle CON-R7", { tag: ["@hors-perimetre", "@regle-CON-R7"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Se connecter — règle CON-R8", { tag: ["@regle-CON-R8"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle CON-R9", { tag: ["@regle-CON-R9"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle CON-R10", { tag: ["@regle-CON-R10"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    await ecran.getByRole("button", { name: "Se connecter", exact: true }).click();
    // Message attendu : Erreur de connexion ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider le code", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
  });

  test("Valider — règle CON-R11", { tag: ["@hors-perimetre", "@regle-CON-R11"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider le code", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Activer la double authentification — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Activer la double authentification", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer la double authentification — règle CON-R12", { tag: ["@hors-perimetre", "@regle-CON-R12"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Activer la double authentification", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider et se connecter — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider et se connecter", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
  });

  test("Valider et se connecter — règle CON-R13", { tag: ["@hors-perimetre", "@regle-CON-R13"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider et se connecter", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider et se connecter — règle CON-R14", { tag: ["@hors-perimetre", "@regle-CON-R14"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider et se connecter", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal (2)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider l'inscription", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réinitialiser le mot de passe — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Réinitialiser le mot de passe", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal (2)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).nth(1).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer le mot de passe — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Identifiant", { exact: true }).isVisible()) await ecran.getByLabel("Identifiant", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).check();
    if (await ecran.getByLabel("Code d'authentification", { exact: true }).isVisible()) await ecran.getByLabel("Code d'authentification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code de vérification", { exact: true }).isVisible()) await ecran.getByLabel("Code de vérification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).isVisible()) await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ancien mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nouveau mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).check();
    // Complété : compte dédié au changement de mot de passe (RECETTE_COMPTE_MDP_*, DECISIONS.md, compte de
    // recette dédié) ; le plan « Changement du mot de passe » s'ouvre par « Mot de passe oublié ? » en mode
    // classique (Mot de passe oublié ?.Clic) ; nouveau mot de passe conforme aux critères et différent de l'ancien.
    const ancienMotDePasse = process.env.RECETTE_COMPTE_MDP_MOT_DE_PASSE ?? "";
    await ecran.getByLabel("Identifiant", { exact: true }).fill(process.env.RECETTE_COMPTE_MDP_LOGIN ?? "");
    await ecran.getByRole("link", { name: "Mot de passe oublié ?", exact: true }).click();
    await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill(ancienMotDePasse);
    await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill(`${ancienMotDePasse}N`);
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enregistrer le mot de passe", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : création GPU_HistoMdp.
    // Écriture attendue : modification GPU_HistoMdp.
  });

  test("Enregistrer le mot de passe — règle CON-R15", { tag: ["@attend-L0", "@regle-CON-R15"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    // « Identifiant » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).check();
    if (await ecran.getByLabel("Code d'authentification", { exact: true }).isVisible()) await ecran.getByLabel("Code d'authentification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code de vérification", { exact: true }).isVisible()) await ecran.getByLabel("Code de vérification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).isVisible()) await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ancien mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nouveau mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).check();
    // Complété : [CON-R15] Controle_Validite_Expiration_MotPasse lit l'historique de l'identifiant saisi
    // (HLitRechercheDernier(GPU_HistoMdp, Login, SAI_Login), sortie du champ SAI_Login) : avec un identifiant
    // vide, la règle ne peut pas se déclencher. Compte du jeu d'essai au mot de passe expiré
    // (GPU_HistoMdp 101 « essai.expire », Date_Maj ancienne), saisi après les autres champs puis quitté.
    await ecran.getByLabel("Identifiant", { exact: true }).fill("essai.expire");
    await ecran.getByLabel("Identifiant", { exact: true }).blur();
    await ecran.getByRole("button", { name: "Enregistrer le mot de passe", exact: true }).click();
    await expect(page.getByText("Votre mot de passe à expiré. Changez votre mot de passe.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).nth(2).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Validation — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Validation", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Ok — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ok", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mot de passe oublié ? — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Mot de passe oublié ?", exact: true }).click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mot de passe oublié ? — règle CON-R16", { tag: ["@regle-CON-R16"] }, async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-page=\"connexion\"]");
    await expect(ecran.first()).toBeVisible();
    // « Identifiant » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Faire confiance à cet appareil", exact: true }).check();
    if (await ecran.getByLabel("Code d'authentification", { exact: true }).isVisible()) await ecran.getByLabel("Code d'authentification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code de vérification", { exact: true }).isVisible()) await ecran.getByLabel("Code de vérification", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).isVisible()) await ecran.getByLabel("Nom d'utilisateur (optionnel)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse e-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ancien mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Ancien mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nouveau mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Nouveau mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Connexion automatique sur ce poste", exact: true }).check();
    await ecran.getByRole("link", { name: "Mot de passe oublié ?", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
