import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « ZI_DR_SV8 » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › ZI_DR_SV8", { tag: ["@page-zi-dr-sv8"] }, () => {
  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-page=\"zi-dr-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Voir", exact: true }).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Retour", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-page=\"zi-dr-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Voir", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification DECLARATION_RECOLTE.
    // Écriture attendue : création DECLARATION_RECOLTE.
    // Écriture attendue : suppression SV8_VOLUME.
    // Écriture attendue : création SV8_VOLUME.
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-page=\"zi-dr-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Voir", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supp — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-page=\"zi-dr-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supp", exact: true }).first().click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression DECLARATION_RECOLTE.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supp — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-page=\"zi-dr-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Voir", exact: true }).first().click();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supp", exact: true }).nth(1).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });
});
