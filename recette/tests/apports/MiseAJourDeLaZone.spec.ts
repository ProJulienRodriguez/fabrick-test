import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_MAJ_ZONEVITICOLE_APPORTS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] FEN_MAJ_ZONEVITICOLE_APPORTS (« Mise à jour de la zone viticole sur les apports »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification apports.
  });

  test("Valider — règle FEN_MAJ_ZONEVITICOLE_APPORTS/RAD_VALIDE/R1 : OuiNon(\"Valider la modification de la zone viticoles sur les tickets sélectionnés ?\" + rc + \"Attention il est préconisé de faire une sauvegarde au préalable.\") <> Oui", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle FEN_MAJ_ZONEVITICOLE_APPORTS/Actualiser_Feux/R1 : IDZONE_VITICOLE < 1", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDZONE_VITICOLE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Il faut sélectionner une zone viticole", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle FEN_MAJ_ZONEVITICOLE_APPORTS/Actualiser_Feux/R2 : PAS (IDZONE_VITICOLE < 1) ET HNbEnr(REQ_ProduitsAutorisesContrat) = 0", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDZONE_VITICOLE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Impossible de mettre la nouvelle zone viticole sur l'apport [REQ_Table_APPORTS.NUM_APPORT] [REQ_Table_APPORTS.CODE_APPORTEUR] [REQ_Table_APPORTS.RAISON_SOCIALE].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-de-la-zone");
    const ecran = page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
