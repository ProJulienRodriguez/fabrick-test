import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « SMTP : saisie du mot de passe » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › SMTP : saisie du mot de passe", { tag: ["@page-smtp-saisie-du-mot-de-passe"] }, () => {
  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Sortir (Échap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Mot de passe SMTP", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe SMTP", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider (Entrée) — règle COM-R127", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R128", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R129", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R130", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R131", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R132", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R133", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R134", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R135", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R136", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R137", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle COM-R138", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-page=\"smtp-saisie-du-mot-de-passe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
