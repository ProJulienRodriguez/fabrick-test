import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Table_OPERATIONS_LIGNES (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L2 — Opérations de cave] Table_OPERATIONS_LIGNES (« Historique des opérations »)", () => {
  test("Imprimer l'historique — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer_l_historique").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer l'opération sélectionnée — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer_l_opération_sélectionnée").click();
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier_operation").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — règle Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R1 : PAS HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, Table.IDOPERATIONS_ENTETES) OU PAS HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, Table.IDOPERATIONS_ENTETES) OU OPERATIONS_ENTETES.IDOPERATIONS_ENTETES <> Table.IDOPERATIONS_ENTETES", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Modifier_operation").click();
    // Message calculé à l'origine : [MaFenêtre..Nom] L'opération a été supprimé sur un autre poste..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — règle Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R2 : table.IDTYPE_OPERATION = nOperation_Inventaire", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Modifier_operation").click();
    // Message calculé à l'origine : [MoiMême..nom] Le type de mouvement Manquant/Inventaire ne peut pas être modifié. Veuillez passer par la saisie des manquants/inventaire..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — règle Table_OPERATIONS_LIGNES/Modifier_operation.Clic/R3 : PAS (table.IDTYPE_OPERATION = nOperation_Inventaire) ET PAS (table.IDTYPE_OPERATION = nOperation_Apport) ET PAS (table.IDTYPE_OPERATION = nOperation_Achat) ET PAS (table.IDTYPE_OPERATION = nOperation_Relogement_Entree) ET PAS (table.IDTYPE_OPERATION = nOperation_Distillation) ET PAS (table.IDTYPE_OPERATION = nOperation_Repasse) ET PAS (table.IDTYPE_OPERATION = nOperation_Dilution_alcoolique) ET PAS (table.IDTYPE_OPERATION = nOperation_Embouteillage) ET PAS (table.IDTYPE_OPERATION = nOperation_Regularisation) ET PAS (table.IDTYPE_OPERATION = nOperation_Relogement_Sortie) ET PAS (table.IDTYPE_OPERATION = nOperation_Vente)", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Modifier_operation").click();
    await expect(page.getByText("Ce type de mouvement est inconnu.", { exact: false }).first()).toBeVisible();
  });

  test("Modifier — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier_operation").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Modifier — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier_operation").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Modifier — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier_operation").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle Table_OPERATIONS_LIGNES/Ouvre_Fiche/R1 : sModeOuverture = \"Création\" ET PAS BDD.Controle_Avant_Modifications(sNomFic, \"\", 1)", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R3 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R4 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle Table_OPERATIONS_LIGNES/Ouvre_Fiche/R2 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle Table_OPERATIONS_LIGNES/Ouvre_Fiche/R3 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue(\"Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.\", nNombreLigne) = 2", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    // Message calculé à l'origine : Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Supprimer").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Écriture attendue : suppression OPERATIONS_LIGNES.
    // Écriture attendue : suppression OPERATIONS_ENTETES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Gestion_Operations/Supprime_Operation/R1 : (bSilencieux _OU_ Gestion_Niveau_Securite.Demande_Autorisation(3, \"Suppression d'une opération\")) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, nIDOPERATIONS_ENTETES) ET Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) ET ((OPERATIONS_ENTETES.IDTYPE_OPERATION DANS (nOperation_Distillation, nOperation_Repasse)) = Faux _OU_ bSilencieux _OU_ ouinon(non, \"Les opérations de distillation et de repasse modifient les compteurs alcooliques.\", \"Leur suppression entraine un decalage entre l'index du compteur et le volume d'alcool produit.\", \"Vous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.\", \"Confirmez-vous la suppression ?\")) ET (bSilencieux _OU_ ouinon(non, \"Confirmez-vous la suppression complète de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" ?\", \"L'intégralité de l'opération sera supprimée.\") = Oui) ET (bSilencieux _OU_ ouinon(non, \"La suppression de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" est irréversible et supprimera l'intégralité de l'opération.\", \"Confirmez-vous la suppression complète de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" ?\")) ET PAS (bRetour)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_periode : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Interr_masquerrupture").isVisible()) await ecran.getByTestId("Interr_masquerrupture").check();
    await ecran.getByTestId("Supprimer").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Suppression d'opération [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Supprimer (Suppr) — règle Gestion_Stocks/Recalcule_Stocks/R3 : HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Suppression des lignes de stocks échouées, opération abandonnée [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Table_OPERATIONS_LIGNES/Supprimer/R1 : TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Table_OPERATIONS_LIGNES/Supprimer/R2 : PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue(\"%1\", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement(\"BDD.Controle_Avant_Modifications\", trtProcédureProjet, sNomFic, sFiltre, 3)", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer").click();
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnGarder").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnToutVoir").click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });
});
