import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine ZI_COLLECTE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] ZI_COLLECTE (« ZI_COLLECTE »)", () => {
  test("Supp — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-collecte");
    const ecran = page.locator("[data-ecran=\"ZI_COLLECTE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDBASE_PAIEMENT_COLLECTE").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Supp_COLLECTE").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
    await expect(ecran.first()).toBeVisible();
  });
});
