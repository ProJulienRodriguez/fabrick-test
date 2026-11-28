import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Table_APPORTS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] Table_APPORTS (« Liste des apports »)", () => {
  test("Administrateur — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").last();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Fictif : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R1 : OngletTable = 1 ET (bTicketFacture OU bTicketPreFacture) ET Dialogue(\"La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1\", bAdminSuppr ? \"suppression des lignes sélectionnées (admin) ?\" SINON \"marquer les lignes sélectionnées comme annulées ?\", bTicketFacture ? \"facturés\" SINON \"pré facturés\") = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : La sélection effectuée contient des apports [bTicketFacture ? "facturés" SINON "pré facturés"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R2 : OngletTable = 1 ET bTicketDansOperation ET Dialogue(\"La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1\", bAdminSuppr ? \"suppression des lignes sélectionnées (admin) ?\" SINON \"marquer les lignes sélectionnées comme annulées ?\", sMessageOP) = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R3 : OngletTable = 1 ET bTicketDansRepartition ET Dialogue(\"La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1\", bAdminSuppr ? \"suppression des lignes sélectionnées (admin) ?\" SINON \"marquer les lignes sélectionnées comme annulées ?\", sMessageOP) = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : La sélection effectuée contient des apports [sMessageOP]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin) ?" SINON "marquer les lignes sélectionnées comme annulées ?"].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R4 : OngletTable = 1 ET bTicketDanstransfert", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("Apports La sélection effectuée contient des apports qui ont déjà fait l'objet d'une affectation aux transferts dans l'apurement SV8. Suppression impossible.", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R5 : OngletTable = 1 ET DateValide(dDatePremierSel) ET PAS Gestion_DRM.Controle_DepotDRM(sDatePremierSel, Vrai, sDateDernierDepot) ET Dialogue(\"La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1\", bAdminSuppr ? \"suppression des lignes sélectionnées (admin)\" SINON \"marquer les lignes sélectionnées comme annulées\", \" pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM \" + DateVersChaîne(sDateDernierDepot + \"01\", \"MMMM AAAA\") + \")\") = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Fictif : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : La sélection effectuée contient des apports [" pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM " + DateVersChaîne(sDateDernierDepot + "01", "MMMM AAAA") + ")"]. Confirmez-vous l'opération de [bAdminSuppr ? "suppression des lignes sélectionnées (admin)" SINON "marquer les lignes sélectionnées comme annulées"].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R6 : TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R7 : PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue(\"%1\", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS BDD.Controle_Avant_Modifications(sNomFic, sFiltre, 4 - bAdminSuppr)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Administrateur — règle Table_APPORTS/Supprimer/R8 : PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue(\"%1\", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET nIdcontrat > 0 ET PAS Bloque_Enregistrement(contrat..Nom, nIdcontrat, Faux, Faux)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Fictif : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : Le contrat associé à l'apport [table.NUM_APPORT[TableSelect(sTable, nCompteur)]] est bloqué par un autre poste. Le libérer pour supprimer cet apport..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle BDD/Controle_Avant_Modifications/R1 : sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"RIGHT(NUM_ORDRE,1)='2'\", Vrai) > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La sélection possède des mouvements de contrepartie Suppression impossible", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle BDD/Controle_Avant_Modifications/R2 : sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"RIGHT(NUM_ORDRE,1)='2'\", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"MOUVEMENT_VALIDE=1\", Vrai) > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La sélection possède des mouvements validés Suppression impossible", { exact: false }).first()).toBeVisible();
  });

  test("Administrateur — règle BDD/Controle_Avant_Modifications/R3 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle BDD/Controle_Avant_Modifications/R4 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Administrateur").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Zone viticole — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Zone_viticole").click();
    await expect(page.locator("[data-ecran=\"FEN_MAJ_ZONEVITICOLE_APPORTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  // Btn_MAJ_Rapide est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mise à jour rapide — cas nominal", { tag: ["@attend-L17"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Rapide").click();
    await expect(page.locator("[data-ecran=\"Fen_MAJ\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Sélection rapide — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Selection_Rapide").click();
    await expect(page.locator("[data-ecran=\"Fen_SR_Apports\"]")).toBeVisible();
  });

  // BTN_filtrer est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Autres filtres — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_filtrer").click();
    await expect(page.locator("[data-ecran=\"FENPopup_FiltreApports\"]")).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_CreationApports\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Nouveau (Inser) — règle Table_APPORTS/Ouvre_Fiche/R1 : sModeOuverture = \"Création\" ET PAS BDD.Controle_Avant_Modifications(sNomFic, \"\", 1)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle Table_APPORTS/Ouvre_Fiche/R2 : sModeOuverture = \"Création\" ET PAS Ouvre(FEN_CreationApports, monApportModele, bSaisieEmpreinte)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").last();
    if (await ligne.isVisible()) await ligne.click();
    // Sel_Fictif : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Supprimer").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnGarder").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnToutVoir").click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-ecran=\"Table_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDAPPORTS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });
});
