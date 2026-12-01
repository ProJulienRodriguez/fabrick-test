import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « ZI_COLLECTE » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › ZI_COLLECTE", { tag: ["@page-zi-collecte"] }, () => {
  test("Supp — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-collecte");
    const ecran = page.locator("[data-page=\"zi-collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supp", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
    await expect(ecran.first()).toBeVisible();
  });
});
