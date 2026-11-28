import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Import_Collecte (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L18 — Imports de données] Fen_Import_Collecte (« Importation des collectes »)", () => {
  // Sans objet : BTN_SEL n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("BTN_SEL — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    const choixFichier = page.waitForEvent('filechooser', { timeout: 10000 });
    await ecran.getByTestId("BTN_SEL").click();
    await (await choixFichier).setFiles({ name: 'essai.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 essai') });
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : fSélecteur (ouverture d'un fichier) (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Collecte/controles_champs/R1 : sFichier_Import = \"\" _OU_ fFichierExiste(sFichier_Import) = Faux", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Veuillez sélectionner un fichier d'importation", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Collecte/controles_champs/R2 : PAS (sFichier_Import = \"\" _OU_ fFichierExiste(sFichier_Import) = Faux) ET IDAPPORTEURS = 0", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("Int_Raz_Collecte").isVisible()) await ecran.getByTestId("Int_Raz_Collecte").check();
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : Ligne : [nLigne] [Raison_sociale] CVI : [CVI] inconnu.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Collecte/controles_champs/R3 : PAS (sFichier_Import = \"\" _OU_ fFichierExiste(sFichier_Import) = Faux) ET PAS (IDAPPORTEURS = 0) ET HLitRecherchePremier(sdCVI_EN_DOUBLON, \"CVI\", CVI)", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("Int_Raz_Collecte").isVisible()) await ecran.getByTestId("Int_Raz_Collecte").check();
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : Ligne : [nLigne] [Raison_sociale] CVI : [CVI] en doublon dans les apporteurs.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("Int_Raz_Collecte").isVisible()) await ecran.getByTestId("Int_Raz_Collecte").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
  });

  test("Valider — règle Fen_Import_Collecte/RAD_VALIDE/R1 : Dialogue(\"Confirmez-vous l'importation des collectes ?\") = 2", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous l'importation des collectes ?", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-collectes");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Collecte\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CVI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
