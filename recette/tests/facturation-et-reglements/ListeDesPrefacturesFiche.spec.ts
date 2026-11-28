import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_PREFACTURES_ENTETES (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L8 — Facturation et règlements] Fiche_PREFACTURES_ENTETES (« Fiche préfacture »)", () => {
  test("Actualiser la TVA — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R1 : PAS (:m_TYPE DANS (::nTypeFacture_Collecte, ::nTypeFacture_Apport, ::nTypeFacture_Manuel, ::nTypeFacture_Regroupement))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Type de préfacture non renseigné", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R2 : :m_CAMPAGNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Campagne non renseignée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R3 : PAS datevalide(:m_DATE_PREFACTURE)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    // DATE_PREFACTURE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Date de préfacture non renseignée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R4 : :m_IDAPPORTEURS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Apporteur non renseigné", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R5 : :tTab_Prefactures_Lignes..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Aucune ligne de produit dans la préfacture", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R6 : PAS (:Est_Facture()) ET PAS bOK", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R7 : :MONTANT_TTC = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("Montant TTC à 0", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R8 : :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_MONTANT_COLLECTE > 0 ET :m_MONTANT_COLLECTE <> :m_MONTANT_HT", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    // Message calculé à l'origine : Montant HT ([:m_MONTANT_HT]) différent du montant collecte ([:m_MONTANT_COLLECTE]).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R9 : :m_IDPREFACTURES_ENTETES < 1 ET :m_TYPE = ::nTypeFacture_Collecte ET :m_IDPREFACTURES_ENTETES_COLLECTE > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("La collecte a déjà générée une préfacture", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle Cl_Prefacture_Entete/Controle_Prefacture/R10 : PAS (:m_IDPREFACTURES_ENTETES < 1) ET :Est_Facture() = Faux ET HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, :m_IDPREFACTURES_ENTETES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Actualise_TVA").click();
    await expect(page.getByText("La préfacture a déjà été facturée", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_préfacture").click();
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

  test("Edition préfacture — règle Etats/Lance_Edition/R1 : PAS (sReference = \"EN_OP_001\") ET PAS (sReference = \"EN_OP_002\") ET PAS (sReference = \"EN_OP_003\") ET PAS (sReference = \"PD_OP_001\") ET PAS (sReference = \"PD_OP_002\") ET PAS (sReference = \"PD_OP_003\") ET PAS (sReference = \"PD_OP_004\") ET PAS (sReference = \"PD_OP_005\") ET PAS (sReference = \"SO_OP_001\") ET PAS (sReference = \"SO_OP_002\") ET PAS (sReference = \"SO_OP_003\") ET PAS (sReference = \"AP-TR-001\") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> \"\" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Remplir_Selection_Impression/R1 : PAS (bOk)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Référence : [sReference] inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Controle_MDP_Utilisateur_RGPD/R1 : Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R1 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue(\"Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €\", nTotal, NumériqueVersChaîne(mTotal_HT, \",2fS\"), NumériqueVersChaîne(mTotal_TVA, \",2fS\"), NumériqueVersChaîne(mTotal_TTC, \",2fS\")) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R2 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R3 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R4 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    // NOM laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Edition_préfacture").click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R5 : sReference = \"CO-FA-02\" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    // NOM laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Utilitaires/Verifications_Adresse_Email/R2 : PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ \"\") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [sLibelle] E-Mail : [sValeurAVerifier].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Gestion_FeuxTricolores/Controle_Feux/R1 : :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon(\"Il y a des avertissements.\" + RC + \"Valider ?\") = Oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_Individuelle_PDF/R1 : SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_Individuelle_PDF/R2 : SelectionRecue:Est_Envoie_Email() ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_Individuelle_PDF/R3 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET fRépertoireExiste(sRepertoire + \"_SM\") ET PAS fRepSupprime(sRepertoire + \"_SM\", frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Lance_Edition_Individuelle_PDF/R4 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire + \"_SM\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Traite_EditionIndividuellePDF/R1 : nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + \"Detail_Mailing.txt\", foLectureEcriture + foCréation) <> -1)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    // NOM laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle Etats/Traite_EditionIndividuellePDF/R2 : nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    await ecran.getByTestId("Edition_préfacture").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition facture — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("NUM_PREFACTURE").isVisible()) await ecran.getByTestId("NUM_PREFACTURE").fill("1");
    if (await ecran.getByTestId("DATE_PREFACTURE").isVisible()) await ecran.getByTestId("DATE_PREFACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DATE_FACTURE").isVisible()) await ecran.getByTestId("DATE_FACTURE").fill("2026-01-01");
    if (await ecran.getByTestId("NOM").isVisible()) await ecran.getByTestId("NOM").fill("Essai");
    if (await ecran.getByTestId("PRENOM").isVisible()) await ecran.getByTestId("PRENOM").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("TEXTE_ENTETE").isVisible()) await ecran.getByTestId("TEXTE_ENTETE").fill("Essai");
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("TEXTE_PIED").isVisible()) await ecran.getByTestId("TEXTE_PIED").fill("Essai");
    if (await ecran.getByTestId("DATE_REGLEMENT").isVisible()) await ecran.getByTestId("DATE_REGLEMENT").fill("2026-01-01");
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Int_Destination_Groupement").isVisible()) await ecran.getByTestId("Int_Destination_Groupement").check();
    if (await ecran.getByTestId("TITRE").isVisible()) await ecran.getByTestId("TITRE").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_facture").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : création FACTURES_ENTETES.
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Ajouter — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_Ligne").click();
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_PAIEMENT\"]")).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Enlever_Ligne").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Down").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Up").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_PREFACTURES_ENTETES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NUM_LIGNE").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
