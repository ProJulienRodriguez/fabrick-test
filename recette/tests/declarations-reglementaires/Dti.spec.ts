import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine ComposantDTI.Fen_Principale (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L3 — Déclarations réglementaires] ComposantDTI.Fen_Principale (« DTI + »)", () => {
  test("Mise à jour des données Gamma — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mise_à_jour_des_données_Gamma").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Enregistrer_la_saisie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Enregistrer la saisie — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Enregistrer_la_saisie").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // Enregistrer_la_saisie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Enregistrer la saisie — règle DAA/EnregistrerDonnees/R1 : PAS (fOuvre(sFichier, foLectureEcriture + foCréation) <> -1)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Enregistrer_la_saisie").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ouvrir_un_fichier").click();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — règle DAA/InitialiserDAA/R1 : fOuvre(sNomFichier) <> -1 ET PAS (fLitLigne(nIdFichier) ~~ \"DTI+\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ouvrir_un_fichier").click();
    await expect(page.getByText("Le fichier à ouvrir n'est pas un fichier DTI+", { exact: false }).first()).toBeVisible();
  });

  test("Ouvrir un fichier — règle DAA/InitialiserDAA/R3 : fOuvre(sNomFichier) <> -1 ET PAS (ExtraitChaîne(sResLecture, 2, \"|\") = \"DAA\" OU ExtraitChaîne(sResLecture, 2, \"|\") = \"DSA\" OU ExtraitChaîne(sResLecture, 2, \"|\") = \"DAC\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ouvrir_un_fichier").click();
    await expect(page.getByText("Type de document inconnu", { exact: false }).first()).toBeVisible();
  });

  test("Prodou@ne — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_Prodouane").click();
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Image4 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image4").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup\"]")).toBeVisible();
  });

  test("Image3 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image3").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup\"]")).toBeVisible();
  });

  test("Image2 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image2").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup\"]")).toBeVisible();
  });

  test("Image1 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image1").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup\"]")).toBeVisible();
  });

  test("Image5 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image5").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup\"]")).toBeVisible();
  });

  test("Bouton — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_modif").click();
    await expect(page.locator("[data-ecran=\"Fen_Popup_MultiSel\"]")).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("QUITT").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Valider").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ControleAvantValidation/R1 : contient(Fen_Principale.NumeroReference, \"/\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DateExp").isVisible()) await ecran.getByTestId("DateExp").fill("2026-01-01");
    if (await ecran.getByTestId("DateFacture").isVisible()) await ecran.getByTestId("DateFacture").fill("2026-01-01");
    if (await ecran.getByTestId("Type_de_Garant").isVisible()) await ecran.getByTestId("Type_de_Garant").fill("Essai");
    if (await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").isVisible()) await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").fill("Essai");
    if (await ecran.getByTestId("Informations_Scelles").isVisible()) await ecran.getByTestId("Informations_Scelles").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_transp").isVisible()) await ecran.getByTestId("NumeroTVA_transp").fill("1");
    if (await ecran.getByTestId("OrganisateurTransp").isVisible()) await ecran.getByTestId("OrganisateurTransp").fill("Essai");
    if (await ecran.getByTestId("Type_de_Destination").isVisible()) await ecran.getByTestId("Type_de_Destination").fill("Essai");
    if (await ecran.getByTestId("TypeSceaux").isVisible()) await ecran.getByTestId("TypeSceaux").fill("Essai");
    if (await ecran.getByTestId("Immatriculation").isVisible()) await ecran.getByTestId("Immatriculation").fill("Essai");
    if (await ecran.getByTestId("MoyenTransp").isVisible()) await ecran.getByTestId("MoyenTransp").fill("Essai");
    if (await ecran.getByTestId("DureeTransp").isVisible()) await ecran.getByTestId("DureeTransp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_RepFisc").isVisible()) await ecran.getByTestId("NumeroAccise_RepFisc").fill("1");
    if (await ecran.getByTestId("LieuExpedition").isVisible()) await ecran.getByTestId("LieuExpedition").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_RepFisc").isVisible()) await ecran.getByTestId("NumeroTVA_RepFisc").fill("1");
    if (await ecran.getByTestId("NomRepFisc").isVisible()) await ecran.getByTestId("NomRepFisc").fill("Essai");
    if (await ecran.getByTestId("CPRepFisc").isVisible()) await ecran.getByTestId("CPRepFisc").fill("Essai");
    if (await ecran.getByTestId("adr1RepFisc").isVisible()) await ecran.getByTestId("adr1RepFisc").fill("Essai");
    if (await ecran.getByTestId("adr2RepFisc").isVisible()) await ecran.getByTestId("adr2RepFisc").fill("Essai");
    if (await ecran.getByTestId("VilleRepFisc").isVisible()) await ecran.getByTestId("VilleRepFisc").fill("Essai");
    if (await ecran.getByTestId("PaysRepFisc").isVisible()) await ecran.getByTestId("PaysRepFisc").fill("Essai");
    if (await ecran.getByTestId("NomTransp").isVisible()) await ecran.getByTestId("NomTransp").fill("Essai");
    if (await ecran.getByTestId("adr1Transp").isVisible()) await ecran.getByTestId("adr1Transp").fill("Essai");
    if (await ecran.getByTestId("CPTransp").isVisible()) await ecran.getByTestId("CPTransp").fill("Essai");
    if (await ecran.getByTestId("adr2Transp").isVisible()) await ecran.getByTestId("adr2Transp").fill("Essai");
    if (await ecran.getByTestId("VilleTransp").isVisible()) await ecran.getByTestId("VilleTransp").fill("Essai");
    if (await ecran.getByTestId("PaysTransp").isVisible()) await ecran.getByTestId("PaysTransp").fill("Essai");
    if (await ecran.getByTestId("PaysDestination").isVisible()) await ecran.getByTestId("PaysDestination").fill("Essai");
    if (await ecran.getByTestId("PaysExpedition").isVisible()) await ecran.getByTestId("PaysExpedition").fill("Essai");
    if (await ecran.getByTestId("Garantie").isVisible()) await ecran.getByTestId("Garantie").fill("Essai");
    if (await ecran.getByTestId("CPDest2").isVisible()) await ecran.getByTestId("CPDest2").fill("Essai");
    if (await ecran.getByTestId("NomDest2").isVisible()) await ecran.getByTestId("NomDest2").fill("Essai");
    if (await ecran.getByTestId("adr1Dest2").isVisible()) await ecran.getByTestId("adr1Dest2").fill("Essai");
    if (await ecran.getByTestId("VilleDest2").isVisible()) await ecran.getByTestId("VilleDest2").fill("Essai");
    if (await ecran.getByTestId("adr2Dest2").isVisible()) await ecran.getByTestId("adr2Dest2").fill("Essai");
    if (await ecran.getByTestId("PaysDest2").isVisible()) await ecran.getByTestId("PaysDest2").fill("Essai");
    if (await ecran.getByTestId("NumeroFacture").isVisible()) await ecran.getByTestId("NumeroFacture").fill("1");
    if (await ecran.getByTestId("NumeroAcciseDest").isVisible()) await ecran.getByTestId("NumeroAcciseDest").fill("1");
    // NumeroReference laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NumeroAcciseExp").isVisible()) await ecran.getByTestId("NumeroAcciseExp").fill("1");
    if (await ecran.getByTestId("NumeroTVA1").isVisible()) await ecran.getByTestId("NumeroTVA1").fill("1");
    if (await ecran.getByTestId("NomDest").isVisible()) await ecran.getByTestId("NomDest").fill("Essai");
    if (await ecran.getByTestId("adr1Dest").isVisible()) await ecran.getByTestId("adr1Dest").fill("Essai");
    if (await ecran.getByTestId("adr2Dest").isVisible()) await ecran.getByTestId("adr2Dest").fill("Essai");
    if (await ecran.getByTestId("CPDest").isVisible()) await ecran.getByTestId("CPDest").fill("Essai");
    if (await ecran.getByTestId("VilleDest").isVisible()) await ecran.getByTestId("VilleDest").fill("Essai");
    if (await ecran.getByTestId("PaysDest").isVisible()) await ecran.getByTestId("PaysDest").fill("Essai");
    if (await ecran.getByTestId("PaysExp").isVisible()) await ecran.getByTestId("PaysExp").fill("Essai");
    if (await ecran.getByTestId("VilleExp").isVisible()) await ecran.getByTestId("VilleExp").fill("Essai");
    if (await ecran.getByTestId("CPExp").isVisible()) await ecran.getByTestId("CPExp").fill("Essai");
    if (await ecran.getByTestId("adr2Exp").isVisible()) await ecran.getByTestId("adr2Exp").fill("Essai");
    if (await ecran.getByTestId("adr1Exp").isVisible()) await ecran.getByTestId("adr1Exp").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA").isVisible()) await ecran.getByTestId("NumeroTVA").fill("1");
    if (await ecran.getByTestId("NomExp").isVisible()) await ecran.getByTestId("NomExp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_Livraison").isVisible()) await ecran.getByTestId("NumeroAccise_Livraison").fill("1");
    if (await ecran.getByTestId("DateEnlevement").isVisible()) await ecran.getByTestId("DateEnlevement").fill("2026-01-01");
    if (await ecran.getByTestId("HeureEnlevement").isVisible()) await ecran.getByTestId("HeureEnlevement").fill("12:00");
    if (await ecran.getByTestId("Num_Ref_Bureau_Export").isVisible()) await ecran.getByTestId("Num_Ref_Bureau_Export").fill("1");
    if (await ecran.getByTestId("NomAutorComp").isVisible()) await ecran.getByTestId("NomAutorComp").fill("Essai");
    if (await ecran.getByTestId("adr1AutorComp").isVisible()) await ecran.getByTestId("adr1AutorComp").fill("Essai");
    if (await ecran.getByTestId("adr2AutorComp").isVisible()) await ecran.getByTestId("adr2AutorComp").fill("Essai");
    if (await ecran.getByTestId("VilleAutorComp").isVisible()) await ecran.getByTestId("VilleAutorComp").fill("Essai");
    if (await ecran.getByTestId("PaysAutorComp").isVisible()) await ecran.getByTestId("PaysAutorComp").fill("Essai");
    if (await ecran.getByTestId("CPAutorComp").isVisible()) await ecran.getByTestId("CPAutorComp").fill("Essai");
    // type_circ : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("nrefburlieuexp").isVisible()) await ecran.getByTestId("nrefburlieuexp").fill("Essai");
    if (await ecran.getByTestId("Nombre").isVisible()) await ecran.getByTestId("Nombre").fill("1");
    if (await ecran.getByTestId("Interr_Soumission").isVisible()) await ecran.getByTestId("Interr_Soumission").check();
    if (await ecran.getByTestId("CHEMINXML").isVisible()) await ecran.getByTestId("CHEMINXML").fill("Essai");
    // SEL_TYPEDOC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("Le numéro de référence ne peux pas contenir le caractère '/'.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ControleAvantValidation/R2 : bErreur", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ControleAvantValidation/R3 : PAS bOkAdresse", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ControleChamp/R1 : bCondition ET PAS bSansretour", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ControleChamp/R2 : PAS (bCondition) ET bErreur _ET_ PAS bSansretour", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Controle_Duree/R1 : Gauche(sDuree, 1) <> \"H\" ET Gauche(sDuree, 1) <> \"D\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La durée de Transport n'est pas au bon format .(Hnn ou Dnn)", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Controle_Duree/R2 : PAS (sDuree[[nCompteur A nCompteur]] >= \"0\" ET sDuree[[nCompteur A nCompteur]] <= \"9\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La durée de Transport n'est pas au bon format .(Hnn ou Dnn)", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Controler_Adresse/R1 : sAdresseAControler <> \"\" ET sNomRue = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    // Message calculé à l'origine : L'adresse de [{sChampLibelle, indChamp}..libelle] est incorrecte Un nom de rue doit être saisi.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Controle_Lignes_Produit/R1 : Fen_Principale.Onglet1.TableProduits.Categorie_Produit_Vinicole[nCompteur] = \"4\" ET Fen_Principale.Onglet1.TableProduits.PaysOrigine[nCompteur] = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DateExp").isVisible()) await ecran.getByTestId("DateExp").fill("2026-01-01");
    if (await ecran.getByTestId("DateFacture").isVisible()) await ecran.getByTestId("DateFacture").fill("2026-01-01");
    if (await ecran.getByTestId("Type_de_Garant").isVisible()) await ecran.getByTestId("Type_de_Garant").fill("Essai");
    if (await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").isVisible()) await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").fill("Essai");
    if (await ecran.getByTestId("Informations_Scelles").isVisible()) await ecran.getByTestId("Informations_Scelles").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_transp").isVisible()) await ecran.getByTestId("NumeroTVA_transp").fill("1");
    if (await ecran.getByTestId("OrganisateurTransp").isVisible()) await ecran.getByTestId("OrganisateurTransp").fill("Essai");
    if (await ecran.getByTestId("Type_de_Destination").isVisible()) await ecran.getByTestId("Type_de_Destination").fill("Essai");
    if (await ecran.getByTestId("TypeSceaux").isVisible()) await ecran.getByTestId("TypeSceaux").fill("Essai");
    if (await ecran.getByTestId("Immatriculation").isVisible()) await ecran.getByTestId("Immatriculation").fill("Essai");
    if (await ecran.getByTestId("MoyenTransp").isVisible()) await ecran.getByTestId("MoyenTransp").fill("Essai");
    if (await ecran.getByTestId("DureeTransp").isVisible()) await ecran.getByTestId("DureeTransp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_RepFisc").isVisible()) await ecran.getByTestId("NumeroAccise_RepFisc").fill("1");
    if (await ecran.getByTestId("LieuExpedition").isVisible()) await ecran.getByTestId("LieuExpedition").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_RepFisc").isVisible()) await ecran.getByTestId("NumeroTVA_RepFisc").fill("1");
    if (await ecran.getByTestId("NomRepFisc").isVisible()) await ecran.getByTestId("NomRepFisc").fill("Essai");
    if (await ecran.getByTestId("CPRepFisc").isVisible()) await ecran.getByTestId("CPRepFisc").fill("Essai");
    if (await ecran.getByTestId("adr1RepFisc").isVisible()) await ecran.getByTestId("adr1RepFisc").fill("Essai");
    if (await ecran.getByTestId("adr2RepFisc").isVisible()) await ecran.getByTestId("adr2RepFisc").fill("Essai");
    if (await ecran.getByTestId("VilleRepFisc").isVisible()) await ecran.getByTestId("VilleRepFisc").fill("Essai");
    if (await ecran.getByTestId("PaysRepFisc").isVisible()) await ecran.getByTestId("PaysRepFisc").fill("Essai");
    if (await ecran.getByTestId("NomTransp").isVisible()) await ecran.getByTestId("NomTransp").fill("Essai");
    if (await ecran.getByTestId("adr1Transp").isVisible()) await ecran.getByTestId("adr1Transp").fill("Essai");
    if (await ecran.getByTestId("CPTransp").isVisible()) await ecran.getByTestId("CPTransp").fill("Essai");
    if (await ecran.getByTestId("adr2Transp").isVisible()) await ecran.getByTestId("adr2Transp").fill("Essai");
    if (await ecran.getByTestId("VilleTransp").isVisible()) await ecran.getByTestId("VilleTransp").fill("Essai");
    if (await ecran.getByTestId("PaysTransp").isVisible()) await ecran.getByTestId("PaysTransp").fill("Essai");
    if (await ecran.getByTestId("PaysDestination").isVisible()) await ecran.getByTestId("PaysDestination").fill("Essai");
    if (await ecran.getByTestId("PaysExpedition").isVisible()) await ecran.getByTestId("PaysExpedition").fill("Essai");
    if (await ecran.getByTestId("Garantie").isVisible()) await ecran.getByTestId("Garantie").fill("Essai");
    if (await ecran.getByTestId("CPDest2").isVisible()) await ecran.getByTestId("CPDest2").fill("Essai");
    if (await ecran.getByTestId("NomDest2").isVisible()) await ecran.getByTestId("NomDest2").fill("Essai");
    if (await ecran.getByTestId("adr1Dest2").isVisible()) await ecran.getByTestId("adr1Dest2").fill("Essai");
    if (await ecran.getByTestId("VilleDest2").isVisible()) await ecran.getByTestId("VilleDest2").fill("Essai");
    if (await ecran.getByTestId("adr2Dest2").isVisible()) await ecran.getByTestId("adr2Dest2").fill("Essai");
    if (await ecran.getByTestId("PaysDest2").isVisible()) await ecran.getByTestId("PaysDest2").fill("Essai");
    if (await ecran.getByTestId("NumeroFacture").isVisible()) await ecran.getByTestId("NumeroFacture").fill("1");
    if (await ecran.getByTestId("NumeroAcciseDest").isVisible()) await ecran.getByTestId("NumeroAcciseDest").fill("1");
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    if (await ecran.getByTestId("NumeroAcciseExp").isVisible()) await ecran.getByTestId("NumeroAcciseExp").fill("1");
    if (await ecran.getByTestId("NumeroTVA1").isVisible()) await ecran.getByTestId("NumeroTVA1").fill("1");
    if (await ecran.getByTestId("NomDest").isVisible()) await ecran.getByTestId("NomDest").fill("Essai");
    if (await ecran.getByTestId("adr1Dest").isVisible()) await ecran.getByTestId("adr1Dest").fill("Essai");
    if (await ecran.getByTestId("adr2Dest").isVisible()) await ecran.getByTestId("adr2Dest").fill("Essai");
    if (await ecran.getByTestId("CPDest").isVisible()) await ecran.getByTestId("CPDest").fill("Essai");
    if (await ecran.getByTestId("VilleDest").isVisible()) await ecran.getByTestId("VilleDest").fill("Essai");
    if (await ecran.getByTestId("PaysDest").isVisible()) await ecran.getByTestId("PaysDest").fill("Essai");
    if (await ecran.getByTestId("PaysExp").isVisible()) await ecran.getByTestId("PaysExp").fill("Essai");
    if (await ecran.getByTestId("VilleExp").isVisible()) await ecran.getByTestId("VilleExp").fill("Essai");
    if (await ecran.getByTestId("CPExp").isVisible()) await ecran.getByTestId("CPExp").fill("Essai");
    if (await ecran.getByTestId("adr2Exp").isVisible()) await ecran.getByTestId("adr2Exp").fill("Essai");
    if (await ecran.getByTestId("adr1Exp").isVisible()) await ecran.getByTestId("adr1Exp").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA").isVisible()) await ecran.getByTestId("NumeroTVA").fill("1");
    if (await ecran.getByTestId("NomExp").isVisible()) await ecran.getByTestId("NomExp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_Livraison").isVisible()) await ecran.getByTestId("NumeroAccise_Livraison").fill("1");
    if (await ecran.getByTestId("DateEnlevement").isVisible()) await ecran.getByTestId("DateEnlevement").fill("2026-01-01");
    if (await ecran.getByTestId("HeureEnlevement").isVisible()) await ecran.getByTestId("HeureEnlevement").fill("12:00");
    if (await ecran.getByTestId("Num_Ref_Bureau_Export").isVisible()) await ecran.getByTestId("Num_Ref_Bureau_Export").fill("1");
    if (await ecran.getByTestId("NomAutorComp").isVisible()) await ecran.getByTestId("NomAutorComp").fill("Essai");
    if (await ecran.getByTestId("adr1AutorComp").isVisible()) await ecran.getByTestId("adr1AutorComp").fill("Essai");
    if (await ecran.getByTestId("adr2AutorComp").isVisible()) await ecran.getByTestId("adr2AutorComp").fill("Essai");
    if (await ecran.getByTestId("VilleAutorComp").isVisible()) await ecran.getByTestId("VilleAutorComp").fill("Essai");
    if (await ecran.getByTestId("PaysAutorComp").isVisible()) await ecran.getByTestId("PaysAutorComp").fill("Essai");
    if (await ecran.getByTestId("CPAutorComp").isVisible()) await ecran.getByTestId("CPAutorComp").fill("Essai");
    // type_circ : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("nrefburlieuexp").isVisible()) await ecran.getByTestId("nrefburlieuexp").fill("Essai");
    if (await ecran.getByTestId("Nombre").isVisible()) await ecran.getByTestId("Nombre").fill("1");
    if (await ecran.getByTestId("Interr_Soumission").isVisible()) await ecran.getByTestId("Interr_Soumission").check();
    if (await ecran.getByTestId("CHEMINXML").isVisible()) await ecran.getByTestId("CHEMINXML").fill("Essai");
    // SEL_TYPEDOC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("Le pays d'origine est obligatoire pour les vins importés", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Controle_Lignes_Produit/R2 : Fen_Principale.Onglet1.TableProduits.Qté[nCompteur] < 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DateExp").isVisible()) await ecran.getByTestId("DateExp").fill("2026-01-01");
    if (await ecran.getByTestId("DateFacture").isVisible()) await ecran.getByTestId("DateFacture").fill("2026-01-01");
    if (await ecran.getByTestId("Type_de_Garant").isVisible()) await ecran.getByTestId("Type_de_Garant").fill("Essai");
    if (await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").isVisible()) await ecran.getByTestId("Informations_Complémentaires_sur_le_Transport").fill("Essai");
    if (await ecran.getByTestId("Informations_Scelles").isVisible()) await ecran.getByTestId("Informations_Scelles").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_transp").isVisible()) await ecran.getByTestId("NumeroTVA_transp").fill("1");
    if (await ecran.getByTestId("OrganisateurTransp").isVisible()) await ecran.getByTestId("OrganisateurTransp").fill("Essai");
    if (await ecran.getByTestId("Type_de_Destination").isVisible()) await ecran.getByTestId("Type_de_Destination").fill("Essai");
    if (await ecran.getByTestId("TypeSceaux").isVisible()) await ecran.getByTestId("TypeSceaux").fill("Essai");
    if (await ecran.getByTestId("Immatriculation").isVisible()) await ecran.getByTestId("Immatriculation").fill("Essai");
    if (await ecran.getByTestId("MoyenTransp").isVisible()) await ecran.getByTestId("MoyenTransp").fill("Essai");
    if (await ecran.getByTestId("DureeTransp").isVisible()) await ecran.getByTestId("DureeTransp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_RepFisc").isVisible()) await ecran.getByTestId("NumeroAccise_RepFisc").fill("1");
    if (await ecran.getByTestId("LieuExpedition").isVisible()) await ecran.getByTestId("LieuExpedition").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA_RepFisc").isVisible()) await ecran.getByTestId("NumeroTVA_RepFisc").fill("1");
    if (await ecran.getByTestId("NomRepFisc").isVisible()) await ecran.getByTestId("NomRepFisc").fill("Essai");
    if (await ecran.getByTestId("CPRepFisc").isVisible()) await ecran.getByTestId("CPRepFisc").fill("Essai");
    if (await ecran.getByTestId("adr1RepFisc").isVisible()) await ecran.getByTestId("adr1RepFisc").fill("Essai");
    if (await ecran.getByTestId("adr2RepFisc").isVisible()) await ecran.getByTestId("adr2RepFisc").fill("Essai");
    if (await ecran.getByTestId("VilleRepFisc").isVisible()) await ecran.getByTestId("VilleRepFisc").fill("Essai");
    if (await ecran.getByTestId("PaysRepFisc").isVisible()) await ecran.getByTestId("PaysRepFisc").fill("Essai");
    if (await ecran.getByTestId("NomTransp").isVisible()) await ecran.getByTestId("NomTransp").fill("Essai");
    if (await ecran.getByTestId("adr1Transp").isVisible()) await ecran.getByTestId("adr1Transp").fill("Essai");
    if (await ecran.getByTestId("CPTransp").isVisible()) await ecran.getByTestId("CPTransp").fill("Essai");
    if (await ecran.getByTestId("adr2Transp").isVisible()) await ecran.getByTestId("adr2Transp").fill("Essai");
    if (await ecran.getByTestId("VilleTransp").isVisible()) await ecran.getByTestId("VilleTransp").fill("Essai");
    if (await ecran.getByTestId("PaysTransp").isVisible()) await ecran.getByTestId("PaysTransp").fill("Essai");
    if (await ecran.getByTestId("PaysDestination").isVisible()) await ecran.getByTestId("PaysDestination").fill("Essai");
    if (await ecran.getByTestId("PaysExpedition").isVisible()) await ecran.getByTestId("PaysExpedition").fill("Essai");
    if (await ecran.getByTestId("Garantie").isVisible()) await ecran.getByTestId("Garantie").fill("Essai");
    if (await ecran.getByTestId("CPDest2").isVisible()) await ecran.getByTestId("CPDest2").fill("Essai");
    if (await ecran.getByTestId("NomDest2").isVisible()) await ecran.getByTestId("NomDest2").fill("Essai");
    if (await ecran.getByTestId("adr1Dest2").isVisible()) await ecran.getByTestId("adr1Dest2").fill("Essai");
    if (await ecran.getByTestId("VilleDest2").isVisible()) await ecran.getByTestId("VilleDest2").fill("Essai");
    if (await ecran.getByTestId("adr2Dest2").isVisible()) await ecran.getByTestId("adr2Dest2").fill("Essai");
    if (await ecran.getByTestId("PaysDest2").isVisible()) await ecran.getByTestId("PaysDest2").fill("Essai");
    if (await ecran.getByTestId("NumeroFacture").isVisible()) await ecran.getByTestId("NumeroFacture").fill("1");
    if (await ecran.getByTestId("NumeroAcciseDest").isVisible()) await ecran.getByTestId("NumeroAcciseDest").fill("1");
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    if (await ecran.getByTestId("NumeroAcciseExp").isVisible()) await ecran.getByTestId("NumeroAcciseExp").fill("1");
    if (await ecran.getByTestId("NumeroTVA1").isVisible()) await ecran.getByTestId("NumeroTVA1").fill("1");
    if (await ecran.getByTestId("NomDest").isVisible()) await ecran.getByTestId("NomDest").fill("Essai");
    if (await ecran.getByTestId("adr1Dest").isVisible()) await ecran.getByTestId("adr1Dest").fill("Essai");
    if (await ecran.getByTestId("adr2Dest").isVisible()) await ecran.getByTestId("adr2Dest").fill("Essai");
    if (await ecran.getByTestId("CPDest").isVisible()) await ecran.getByTestId("CPDest").fill("Essai");
    if (await ecran.getByTestId("VilleDest").isVisible()) await ecran.getByTestId("VilleDest").fill("Essai");
    if (await ecran.getByTestId("PaysDest").isVisible()) await ecran.getByTestId("PaysDest").fill("Essai");
    if (await ecran.getByTestId("PaysExp").isVisible()) await ecran.getByTestId("PaysExp").fill("Essai");
    if (await ecran.getByTestId("VilleExp").isVisible()) await ecran.getByTestId("VilleExp").fill("Essai");
    if (await ecran.getByTestId("CPExp").isVisible()) await ecran.getByTestId("CPExp").fill("Essai");
    if (await ecran.getByTestId("adr2Exp").isVisible()) await ecran.getByTestId("adr2Exp").fill("Essai");
    if (await ecran.getByTestId("adr1Exp").isVisible()) await ecran.getByTestId("adr1Exp").fill("Essai");
    if (await ecran.getByTestId("NumeroTVA").isVisible()) await ecran.getByTestId("NumeroTVA").fill("1");
    if (await ecran.getByTestId("NomExp").isVisible()) await ecran.getByTestId("NomExp").fill("Essai");
    if (await ecran.getByTestId("NumeroAccise_Livraison").isVisible()) await ecran.getByTestId("NumeroAccise_Livraison").fill("1");
    if (await ecran.getByTestId("DateEnlevement").isVisible()) await ecran.getByTestId("DateEnlevement").fill("2026-01-01");
    if (await ecran.getByTestId("HeureEnlevement").isVisible()) await ecran.getByTestId("HeureEnlevement").fill("12:00");
    if (await ecran.getByTestId("Num_Ref_Bureau_Export").isVisible()) await ecran.getByTestId("Num_Ref_Bureau_Export").fill("1");
    if (await ecran.getByTestId("NomAutorComp").isVisible()) await ecran.getByTestId("NomAutorComp").fill("Essai");
    if (await ecran.getByTestId("adr1AutorComp").isVisible()) await ecran.getByTestId("adr1AutorComp").fill("Essai");
    if (await ecran.getByTestId("adr2AutorComp").isVisible()) await ecran.getByTestId("adr2AutorComp").fill("Essai");
    if (await ecran.getByTestId("VilleAutorComp").isVisible()) await ecran.getByTestId("VilleAutorComp").fill("Essai");
    if (await ecran.getByTestId("PaysAutorComp").isVisible()) await ecran.getByTestId("PaysAutorComp").fill("Essai");
    if (await ecran.getByTestId("CPAutorComp").isVisible()) await ecran.getByTestId("CPAutorComp").fill("Essai");
    // type_circ : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("nrefburlieuexp").isVisible()) await ecran.getByTestId("nrefburlieuexp").fill("Essai");
    if (await ecran.getByTestId("Nombre").isVisible()) await ecran.getByTestId("Nombre").fill("1");
    if (await ecran.getByTestId("Interr_Soumission").isVisible()) await ecran.getByTestId("Interr_Soumission").check();
    if (await ecran.getByTestId("CHEMINXML").isVisible()) await ecran.getByTestId("CHEMINXML").fill("Essai");
    // SEL_TYPEDOC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("La quantité doit être positive pour chaque produit", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fonctions_Internes/Creer_XML_DAA_DAC/R1 : XMLDocument(\"DocXML\", SourceXML) = Faux", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    await expect(page.getByText("Le document n'a pas pu être créé.", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Procedures-globales-de-DTI/ValiderXML/R1 : PAS (smachaine = \"Le XML est correct\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-ecran=\"ComposantDTI.Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("CodeProduit").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NumeroReference").isVisible()) await ecran.getByTestId("NumeroReference").fill("1");
    await ecran.getByTestId("Valider").click();
    // Message calculé à l'origine : [smachaine].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
