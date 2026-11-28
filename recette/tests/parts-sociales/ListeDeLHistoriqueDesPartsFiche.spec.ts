import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_PARTS_HISTORIQUE_MVT (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L11 — Parts sociales] Fiche_PARTS_HISTORIQUE_MVT (« Fiche mouvement part sociale »)", () => {
  test("Bouton — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Bouton1").click();
    await expect(page.locator("[data-ecran=\"Table_PARTS_LIBELLE_MVT\"]")).toBeVisible();
  });

  test("Dévalider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("NUM_ORDRE").isVisible()) await ecran.getByTestId("NUM_ORDRE").fill("Essai");
    if (await ecran.getByTestId("CAMPAGNE").isVisible()) await ecran.getByTestId("CAMPAGNE").fill("1");
    if (await ecran.getByTestId("MOUVEMENT_VALIDE").isVisible()) await ecran.getByTestId("MOUVEMENT_VALIDE").check();
    if (await ecran.getByTestId("NUM_FOLIO").isVisible()) await ecran.getByTestId("NUM_FOLIO").fill("Essai");
    if (await ecran.getByTestId("DATE_MVT").isVisible()) await ecran.getByTestId("DATE_MVT").fill("2026-01-01");
    // IDPARTS_TYPE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDPARTS_CODEMVT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DEBIT").isVisible()) await ecran.getByTestId("DEBIT").fill("1");
    if (await ecran.getByTestId("CREDIT").isVisible()) await ecran.getByTestId("CREDIT").fill("1");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Debloque").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification PARTS_HISTORIQUE_MVT.
  });

  test("Dévalider — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee", "@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Debloque").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    await page.locator("[data-ecran=\"Fen_Principale\"]").getByTestId("Btn_Mouvement_Part").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
