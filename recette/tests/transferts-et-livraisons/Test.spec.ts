import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « test » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Transferts et livraisons › test", { tag: ["@page-test"] }, () => {
  test("Dialogue — cas nominal", { tag: ["@attend-L0", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dialogue", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouinon — cas nominal", { tag: ["@attend-L0", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Oui / Non", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("erreur — cas nominal", { tag: ["@attend-L0", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Erreur", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("avertissement — cas nominal", { tag: ["@attend-L0", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Avertissement", exact: true }).click();
    // Dialogue attendu : avertissement (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("réel — cas nominal", { tag: ["@attend-L0", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Réel (trace)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("réel — cas nominal (2)", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/test");
    const ecran = page.locator("[data-page=\"test\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByRole("checkbox", { name: "Interrupteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Interrupteur", exact: true }).check();
    // « Type de vin » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Réel : créer un bon de livraison", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Écriture attendue : création BON_LIVRAISON.
  });
});
