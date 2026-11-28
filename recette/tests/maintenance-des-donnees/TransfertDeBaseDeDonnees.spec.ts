import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_TransfertBase (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L17 — Maintenance des données] Fen_TransfertBase (« Transfert de base de données »)", () => {
  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("FERMER").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Transfer").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R1 : SansEspace(sai_rep) = \"\"", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    // SAI_REP laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("BTN_Transfer").click();
    await expect(page.getByText("Veuillez sélectionner le répertoire ou la copie sera réalisée.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R3 : bOk = Faux", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    await expect(page.getByText("Veuillez sélectionner au moins un fichier à transférer.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R4 : PAS (bOk = Faux) ET PAS fRepCrée(sRepTransfert)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R5 : PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET fRépertoireExiste(sCheminFichier) = Faux ET PAS frepcree(sCheminFichier)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R6 : PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET position(tH_BDD[nCompteur].Fichier, \"\\\") > 0 ET PAS fRepCrée(sCheminFichier)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R7 : PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET TH_BDD[nCompteur].EstUnFichier ET PAS HCopieFichier(\"\", ComplèteRep(sCheminFichier) + sFichier, MaConnexion, +TH_BDD[nCompteur].Fichier, nModeCopie, Jauge1) ET nCompteurEssaiCopie > 10 ET nRetour = 2", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R8 : PAS (bOk = Faux) ET TH_BDD[nCompteur].Sel ET PAS (TH_BDD[nCompteur].EstUnFichier) ET PAS Ouvre_Connexion(sBDD)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R9 : nResultat <> 0", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [zipMsgErreur(nResultat)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R10 : Int_TransfertICS = Vrai ET FTPConnecte(\"***\", ICS_DECRYPTE_AES_256(\"***\"), ICS_DECRYPTE_AES_256(\"***\")) = 0 ET FTPFichierExiste(nResultat, \"/Depot_par_le_client/\" + fExtraitChemin(sFichierZip, fFichier + fExtension))", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : Fichier [sFichierZip] déjà présent sur le serveur..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R11 : Int_TransfertICS = Vrai ET FTPConnecte(\"***\", ICS_DECRYPTE_AES_256(\"***\"), ICS_DECRYPTE_AES_256(\"***\")) = 0 ET PAS FTPEnvoie(nResultat, sFichierZip, \"/Depot_par_le_client\", \"Affiche_Jauge_FTP\", ftpModeBinaire)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fen_TransfertBase/BTN_Transfer.Clic/R12 : Int_TransfertICS = Vrai ET PAS (FTPConnecte(\"***\", ICS_DECRYPTE_AES_256(\"***\"), ICS_DECRYPTE_AES_256(\"***\")) = 0)", async ({ page }) => {
    await page.goto("/#/transfert-de-base-de-donnees");
    const ecran = page.locator("[data-ecran=\"Fen_TransfertBase\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_BDD").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Int_TransfertICS").isVisible()) await ecran.getByTestId("Int_TransfertICS").check();
    if (await ecran.getByTestId("Int_SuppZIP").isVisible()) await ecran.getByTestId("Int_SuppZIP").check();
    if (await ecran.getByTestId("SAI_REP").isVisible()) await ecran.getByTestId("SAI_REP").fill("Essai");
    await ecran.getByTestId("BTN_Transfer").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
