import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Table_STOCKS_PRODUITS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L16 — Stocks et cuverie] Table_STOCKS_PRODUITS (« Liste des stocks de produit »)", () => {
  test("Historique (Ctrl+H) — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Historique").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Historique (Ctrl+H) — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Historique").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Historique (Ctrl+H) — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Historique").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Historique (Ctrl+H) — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Historique").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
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

  test("Nouveau (Inser) — règle Table_STOCKS_PRODUITS/Ouvre_Fiche/R1 : sModeOuverture = \"Création\" ET PAS BDD.Controle_Avant_Modifications(sNomFic, \"\", 1)", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R3 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle BDD/Controle_Avant_Modifications/R4 : sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Nouveau").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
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

  test("Modifier (Ctrl+M) — règle Table_STOCKS_PRODUITS/Ouvre_Fiche/R2 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle Table_STOCKS_PRODUITS/Ouvre_Fiche/R3 : (sModeOuverture = \"Modif\" OU sModeOuverture = \"Visu\") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue(\"Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.\", nNombreLigne) = 2", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Modifier").click();
    // Message calculé à l'origine : Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Site : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_SousEntrepositaire : liste à choisir (valeurs à reprendre de l'écran d'origine).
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

  test("Supprimer (Suppr) — règle Table_STOCKS_PRODUITS/Supprimer/R1 : TableSelectOccurrence(sTable) = 0", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Table_STOCKS_PRODUITS/Supprimer/R2 : PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue(\"%1\", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement(\"BDD.Controle_Avant_Modifications\", trtProcédureProjet, sNomFic, sFiltre, 3)", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Supprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Imprimer").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnGarder").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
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
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnToutVoir").click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-stocks-de-produit");
    const ecran = page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSTOCKS_PRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });
});
