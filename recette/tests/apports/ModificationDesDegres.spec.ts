import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_AFFECTATION_DEGRE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] Fen_AFFECTATION_DEGRE (« Modification des degrés »)", () => {
  test("Appliquer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("INT_MasquerDegre").isVisible()) await ecran.getByTestId("INT_MasquerDegre").check();
    if (await ecran.getByTestId("INT_MasquerAnalyse").isVisible()) await ecran.getByTestId("INT_MasquerAnalyse").check();
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    // Sel_Fictif : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Appliquer").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification APPORTS.
  });

  test("Appliquer — règle Fen_AFFECTATION_DEGRE/Affecter_Degre_Selection/R1 : TableSelect(Table_REQ_ApportSaisieDegres) <= 0", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Appliquer").click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Appliquer — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Appliquer").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/modification-des-degres");
    const ecran = page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
