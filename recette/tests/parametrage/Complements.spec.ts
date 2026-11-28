import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Complements (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fen_Complements (« Compléments »)", () => {
  test("Image — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image").click();
    await expect(page.locator("[data-ecran=\"Composant_Champs_Complementaires.Fen_Choix_Param\"]")).toBeVisible();
  });

  test("Vérifier l'orthographe — cas nominal", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle Fen_Complements/bCorrigerTexte/R1 : PAS (1 <= pnTypeVérification <= 3)", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources][pnTypeVérification].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle Fen_Complements/bCorrigerTexte/R2 : sTemp ~= \"\"", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle Fen_Complements/bCorrigerTexte/R3 : PressePapier() ~= \"\"", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle Fen_Complements/bCorrigerTexte/R4 : pnTypeVérification = 3 ET Position(SansEspace(PressePapier()), \" \") > 0", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle Fen_Complements/bCorrigerTexte/R5 : ObjetActif(\"Word.Application\") = Null ET Word = Null", async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCorrigé").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    // Couleur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // TaillePolice : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaisieTexte").isVisible()) await ecran.getByTestId("SaisieTexte").fill("Essai");
    // Police : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("OK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION.
  });

  test("OK — règle WCP2_CWD_Complements_Configuration/Valide_Enregistrement_Complements/R1 : TableauInfo(:tComplement_Configuration_Modifies, tiNombreLignes) = 1 ET bConfirmationObtenue ET :tComplement_Configuration_Modifies[1][2] = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-ecran=\"Fen_Complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IdComplements").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(page.getByText("Nom du champ complémentaire obligatoire", { exact: false }).first()).toBeVisible();
  });
});
