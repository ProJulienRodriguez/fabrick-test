import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_MODELE_IMPORTAPPORT_ENTETE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L18 — Imports de données] Fiche_MODELE_IMPORTAPPORT_ENTETE (« Fiche modèle d'importation apports »)", () => {
  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1 : monDetail:m_ValeurDefaut <> \"\" ET PAS bDefautOk", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("CODE").isVisible()) await ecran.getByTestId("CODE").fill("Essai");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    // CMB_Format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_Separateur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_AutreSeparateur").isVisible()) await ecran.getByTestId("SAI_AutreSeparateur").fill("Essai");
    if (await ecran.getByTestId("SAI_FormatDate").isVisible()) await ecran.getByTestId("SAI_FormatDate").fill("Essai");
    if (await ecran.getByTestId("NbLigneEntete").isVisible()) await ecran.getByTestId("NbLigneEntete").fill("1");
    if (await ecran.getByTestId("CoefPoids").isVisible()) await ecran.getByTestId("CoefPoids").fill("1");
    if (await ecran.getByTestId("CoefVolume").isVisible()) await ecran.getByTestId("CoefVolume").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2 : monDetail:bObligatoire ET PAS monDetail:DoitExister()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Paramétrage du champ [monDetail:slibellechamp] obligatoire.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3 : nNbApporteur = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Identification de l'apporteur (code ou CVI) obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4 : nNbApporteur = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le poids brut est paramétré mais pas la tare", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("La tare est paramétrée mais pas le poids brut", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8 : PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun poids, ni le volume ne sont paramétrés", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9 : :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= \"\") ET val(monDetailNumero:m_ValeurDefaut) <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("CODE").isVisible()) await ecran.getByTestId("CODE").fill("Essai");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    // CMB_Format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_Separateur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_AutreSeparateur").isVisible()) await ecran.getByTestId("SAI_AutreSeparateur").fill("Essai");
    if (await ecran.getByTestId("SAI_FormatDate").isVisible()) await ecran.getByTestId("SAI_FormatDate").fill("Essai");
    if (await ecran.getByTestId("NbLigneEntete").isVisible()) await ecran.getByTestId("NbLigneEntete").fill("1");
    if (await ecran.getByTestId("CoefPoids").isVisible()) await ecran.getByTestId("CoefPoids").fill("1");
    if (await ecran.getByTestId("CoefVolume").isVisible()) await ecran.getByTestId("CoefVolume").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le numéro par défaut doit être supérieur à 0 !", { exact: false }).first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_MODELE_IMPORTAPPORT_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLibelleChamp").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
