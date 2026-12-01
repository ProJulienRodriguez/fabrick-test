import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Préparation d'un E-Mail » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Courriers et liens › Préparation d'un E-Mail", { tag: ["@page-preparation-d-un-e-mail"] }, () => {
  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-page=\"preparation-d-un-e-mail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-page=\"preparation-d-un-e-mail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Corps de l'e-mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps de l'e-mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet de l'e-mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet de l'e-mail", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification EMAIL_EDITON.
    // Écriture attendue : création EMAIL_EDITON.
  });

  test("Masquer les mots-clé >> — cas nominal", async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-page=\"preparation-d-un-e-mail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Masquer les mots-clés", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
