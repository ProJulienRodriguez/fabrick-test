import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Generation_Operation_Apport_sur_Apport (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L2 — Opérations de cave] Fen_Generation_Operation_Apport_sur_Apport (« Génération des opérations d'apport »)", () => {
  test("Sélection sur type d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORT_TYPE\"]")).toBeVisible();
  });

  test("Annuler la sélection — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R1 : DateValide(Sai_Date_Generation) = Faux", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sai_Date_Generation laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R2 : PAS (Sel_TypeMLV DANS (\"M\", \"L\", \"V\", \"S;F\"))", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Type Marc/Lie/Vin/Autres non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R3 : ListeSelect(IDSITES_DISTILLERIES) < 1", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Site non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R4 : bVisuOK ET tTabOperations..Occurrence = 0", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Aucune opération à générer", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R5 : bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Toutes les opérations sont en erreur", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R6 : bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1)", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Présence d'opérations en erreur", { exact: false }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R7 : PAS (bVisuOK)", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Annuler_Selection").click();
    await expect(page.getByText("Visualisation des opérations d'apport non lancée", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Voir").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Btn_Ajout_Apport n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Bouton — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajout_Apport").click();
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — règle Fen_Generation_Operation_Apport_sur_Apport/Btn_Ajout_Apport.Clic/R1 : table_apports[nIndexLigne].ESTINACTIF = Vrai", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // Sel : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_Date_Generation").isVisible()) await ecran.getByTestId("Sai_Date_Generation").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_Du").isVisible()) await ecran.getByTestId("Sai_Du").fill("Essai");
    if (await ecran.getByTestId("Sai_Au").isVisible()) await ecran.getByTestId("Sai_Au").fill("Essai");
    // Sel_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Une_Entree_Par_Apport").isVisible()) await ecran.getByTestId("Int_Une_Entree_Par_Apport").check();
    if (await ecran.getByTestId("Int_DateGenerationSurApport").isVisible()) await ecran.getByTestId("Int_DateGenerationSurApport").check();
    await ecran.getByTestId("Btn_Ajout_Apport").click();
    await expect(page.getByText("Apports Le produit de l'apport sélectionné est inactif. La ligne est ignorée.", { exact: false }).first()).toBeVisible();
  });

  // Sans objet : BtnOK n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Valider — règle Fen_Generation_Operation_Apport_sur_Apport/RAD_VALIDE/R1 : Dialogue(\"Confirmez-vous la génération des opérations d'apports ?\") = 2", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous la génération des opérations d'apports ?", { exact: false }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_ValEtat").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
