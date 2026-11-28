import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Generation_Prefactures (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L8 — Facturation et règlements] Fen_Generation_Prefactures (« Génération des préfactures »)", () => {
  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
  });

  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Voir").click();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/Charge_Prefactures_Sur_Apports_Groupement/R1 : HNbEnr(sdAPPORTS_Generation_Prefacture) > 0 ET HLitRecherchePremier(sdAPPORTS_Generation_Prefacture, IDTYPE_APPORTEUR, Gestion_Apporteurs.nIDTYPE_APPORTEUR_Individuel)", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Apport sur un type d'apporteur individuel. Sélection non valide.", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/Charge_Prefactures_Sur_Apports_Groupement/R2 : HNbEnr(sdAPPORTS_Generation_Prefacture) > 0 ET bApportSurGroupement ET bApportSurMembreGroupement", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Apports sur un type d'apporteur Groupement/Cave et Adhérent groupement/cave. Sélection non valide.", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R1 : nType_generation = 1 ET nIDPRODUITS_PAIEMENT < 1", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Produit de paiement non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R2 : nType_generation = 1 ET PAS (nIDPRODUITS_PAIEMENT < 1) ET HLitRecherchePremier(PRODUITS_PAIEMENT, IDPRODUITS_PAIEMENT, nIDPRODUITS_PAIEMENT) ET PRODUITS_PAIEMENT.PARAM_MONTANT = 2", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R3 : nType_generation = 1 ET datevalide(Sai_Date_Generation) = Faux", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sai_Date_Generation laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R4 : nType_generation = 1 ET DateValide(Sai_Date_Reglement) = Faux", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sai_Date_Reglement laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Date de règlement non sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R5 : nType_generation = 2 ET DateValide(Sai_Date_Generation) = Faux", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sai_Date_Generation laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R6 : nType_generation = 2 ET Cmb_Type_Apport..ValeurMémorisée < 1", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    // Cmb_Type_Apport laissé vide : la règle doit se déclencher.
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Type d'apport non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R7 : nType_generation = 2 ET Cmb_SITe_Apport..ValeurMémorisée < 1 ET Composant_Parametres.Parametre_Lit(\"Dossier[Options]\", \"ComptabilitéParSIte\") = \"1\"", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    // Cmb_Site_Apport laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Site d'apport non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R8 : bVisuOK ET Table_tTabPrefactures..Occurrence = 0", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Aucune préfacture à générer", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R9 : bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Toutes les préfactures sont en erreur", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R10 : bVisuOK ET PAS (Table_tTabPrefactures..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1)", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Présence de préfactures en erreur", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Fen_Generation_Prefactures/controles_champs/R11 : PAS (bVisuOK)", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("Visualisation des préfactures non lancée", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Cmb_Type_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Type_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Cmb_Site_Apport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Site_Apport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Voir").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Annuler la sélection — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélection sur Produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_PAIEMENT\"]")).toBeVisible();
  });

  test("Sélection sur apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORTS\"]")).toBeVisible();
  });

  test("Image_Apercu — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image_Apercu").click();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Image_Apercu — règle Etats/Controle_MDP_Utilisateur_RGPD/R1 : Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Collecte : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("TITRE_COLLECTE").isVisible()) await ecran.getByTestId("TITRE_COLLECTE").fill("Essai");
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_repartitions : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_apports_Facturation : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Mode_Produit_Ligne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Destination : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Reglement").isVisible()) await ecran.getByTestId("Sai_Date_Reglement").fill("2026-01-01");
    // Cmb_Type_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").isVisible()) await ecran.getByTestId("int_Impression_Ligne_produit_Selectionne").check();
    // Cmb_Type_Facture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Deduction_Collecte").isVisible()) await ecran.getByTestId("Int_Deduction_Collecte").check();
    if (await ecran.getByTestId("TITRE_APPORT").isVisible()) await ecran.getByTestId("TITRE_APPORT").fill("Essai");
    // Cmb_Site_Apport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Image_Apercu").click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).first()).toBeVisible();
  });

  test("Aperçu de toutes les préfactures — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Apercu").click();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : BtnOK n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Valider — règle Fen_Generation_Prefactures/RAD_VALIDE/R1 : Dialogue(\"Confirmez-vous la génération des préfactures ?\") = 2", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous la génération des préfactures ?", { exact: false }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
