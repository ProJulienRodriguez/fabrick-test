import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine ZI_DR_SV8 (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] ZI_DR_SV8 (« ZI_DR_SV8 »)", () => {
  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-ecran=\"ZI_DR_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    // Retour1 est sur le plan 2 de la fenêtre d'origine : DETAIL_SV8 l'affiche d'abord.
    await ecran.getByTestId("DETAIL_SV8").first().click();
    const ligne = ecran.getByTestId("IDSV8_VOLUME").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Retour1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-ecran=\"ZI_DR_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Campagne").last();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("DETAIL_SV8").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification DECLARATION_RECOLTE.
    // Écriture attendue : création DECLARATION_RECOLTE.
    // Écriture attendue : suppression SV8_VOLUME.
    // Écriture attendue : création SV8_VOLUME.
    await expect(ecran.first()).toBeVisible();
  });

  test("Voir — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-ecran=\"ZI_DR_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Campagne").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("DETAIL_SV8").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supp — cas nominal", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-ecran=\"ZI_DR_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Campagne").last();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Supp_DECLARATION").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : suppression DECLARATION_RECOLTE.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supp — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/zi-dr-sv8");
    const ecran = page.locator("[data-ecran=\"ZI_DR_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    // Supp_SV8 est sur le plan 2 de la fenêtre d'origine : DETAIL_SV8 l'affiche d'abord.
    await ecran.getByTestId("DETAIL_SV8").first().click();
    const ligne = ecran.getByTestId("IDSV8_VOLUME").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supp_SV8").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : ouinon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
