import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Wgt_Bouton » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Wgt_Bouton", { tag: ["@page-wgt-bouton"] }, () => {
  test("Supprimer le raccourci — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Supprimer le raccourci — règle COM-R127", { tag: ["@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R128", { tag: ["@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R129", { tag: ["@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R130", { tag: ["@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R131", { tag: ["@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R132", { tag: ["@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R133", { tag: ["@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R134", { tag: ["@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R135", { tag: ["@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R136", { tag: ["@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R137", { tag: ["@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer le raccourci — règle COM-R138", { tag: ["@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/wgt-bouton");
    const ecran = page.locator("[data-page=\"wgt-bouton\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "menu contextuel « Menu contextuel supprime » › Supprimer le raccourci", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
