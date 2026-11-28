import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Table_PREFACTURES_ENTETES (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L8 — Facturation et règlements] Table_PREFACTURES_ENTETES (« Liste des préfactures »)", () => {
  test("Edition de la liste — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_de_la_liste").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Edition des préfactures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Edition des préfactures — règle Etats/Lance_Edition/R1 : PAS (sReference = \"EN_OP_001\") ET PAS (sReference = \"EN_OP_002\") ET PAS (sReference = \"EN_OP_003\") ET PAS (sReference = \"PD_OP_001\") ET PAS (sReference = \"PD_OP_002\") ET PAS (sReference = \"PD_OP_003\") ET PAS (sReference = \"PD_OP_004\") ET PAS (sReference = \"PD_OP_005\") ET PAS (sReference = \"SO_OP_001\") ET PAS (sReference = \"SO_OP_002\") ET PAS (sReference = \"SO_OP_003\") ET PAS (sReference = \"AP-TR-001\") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> \"\" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Remplir_Selection_Impression/R1 : PAS (bOk)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Référence : [sReference] inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Controle_MDP_Utilisateur_RGPD/R1 : Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R1 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue(\"Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €\", nTotal, NumériqueVersChaîne(mTotal_HT, \",2fS\"), NumériqueVersChaîne(mTotal_TVA, \",2fS\"), NumériqueVersChaîne(mTotal_TTC, \",2fS\")) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R2 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R3 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R4 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R5 : sReference = \"CO-FA-02\" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Utilitaires/Verifications_Adresse_Email/R2 : PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ \"\") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [sLibelle] E-Mail : [sValeurAVerifier].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_Individuelle_PDF/R1 : SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_Individuelle_PDF/R2 : SelectionRecue:Est_Envoie_Email() ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_Individuelle_PDF/R3 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET fRépertoireExiste(sRepertoire + \"_SM\") ET PAS fRepSupprime(sRepertoire + \"_SM\", frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Lance_Edition_Individuelle_PDF/R4 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire + \"_SM\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Traite_EditionIndividuellePDF/R1 : nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + \"Detail_Mailing.txt\", foLectureEcriture + foCréation) <> -1)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle Etats/Traite_EditionIndividuellePDF/R2 : nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_préfactures").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des factures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_des_factures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Edition des factures — règle Gestion_FeuxTricolores/Controle_Feux/R1 : :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon(\"Il y a des avertissements.\" + RC + \"Valider ?\") = Oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Edition_des_factures").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réédition des factures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Réédition_des_factures").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Nouveau (Inser) — règle Table_PREFACTURES_ENTETES/Ouvre_Fiche/R1 : sModeOuverture = \"Création\" ET PAS BDD.Controle_Avant_Modifications(sNomFic, \"\", 1)", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Nouveau").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R3 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R4 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Modifier (Ctrl+M) — règle Table_PREFACTURES_ENTETES/Ouvre_Fiche/R2 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle Table_PREFACTURES_ENTETES/Ouvre_Fiche/R3 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue(\"Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.\", nNombreLigne) = 2", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Modifier").click();
    // Message calculé à l'origine : Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").last();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Supprimer").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Table_PREFACTURES_ENTETES/Supprimer/R1 : TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Table_PREFACTURES_ENTETES/Supprimer/R2 : PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue(\"%1\", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement(\"BDD.Controle_Avant_Modifications\", trtProcédureProjet, sNomFic, sFiltre, 3)", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Supprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Imprimer").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnGarder").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnToutVoir").click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });
});
