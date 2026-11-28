import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_APPORTS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] Fiche_APPORTS (« Fiche apport »)", () => {
  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R1 : gclFiche:sRenvoyerModeFenetre() ~~ \"creation\" ET Gauche(SAI_Date, 6) <> Gauche(gDate, 6)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    // SAI_DATE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le mois et l'année de l'apport ne correspond au mois et année en cours", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R2 : renvoi_periode_apport_valide(SCMB_Type.Combo_MC, sai_date) = Faux", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    // SAI_DATE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Date d'apport en dehors des périodes paramétrées dans le type d'apport", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R3 : bapportsolide ET PAS (SAI_POIDSBRUT - SAI_TARE = SAI_POIDSNET)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    // SAI_POIDSBRUT laissé vide : la règle doit se déclencher.
    // SAI_TARE laissé vide : la règle doit se déclencher.
    // SAI_POIDSNET laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Incohérence dans les poids saisis", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R4 : SCMB_Produit > 0 ET (SEL_TypeMLV <> \"V\" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri) ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degobl..nom) ET SAI_DEGRE = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    // SAI_DEGRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    // CMB_TypeVin laissé vide : la règle doit se déclencher.
    // CMB_ZoneViti laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Degré obligatoire !", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R5 : SCMB_Produit > 0 ET (SEL_TypeMLV <> \"V\" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri) ET PAS (fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degobl..nom) ET SAI_DEGRE = 0) ET SAI_DEGRE > 0 ET (SAI_DEGRE < fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degmini..nom) OU 0 < fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.DEGmaxI..nom) < SAI_DEGRE)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    // SAI_DEGRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    // CMB_TypeVin laissé vide : la règle doit se déclencher.
    // CMB_ZoneViti laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Le degré doit être [sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R6 : SCMB_Produit > 0 ET (SEL_TypeMLV <> \"V\" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET PAS (fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri))", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    // CMB_TypeVin laissé vide : la règle doit se déclencher.
    // CMB_ZoneViti laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Produit non autorisé", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R7 : Combo_ApporteursCode <= 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    // Combo_ApporteursCode laissé vide : la règle doit se déclencher.
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Apporteur obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R8 : monEnrApportType.SANSCONTRAT = 0 ET SCMB_Contrat = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Contrat obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R9 : monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET PAS Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Contrat bloqué par un autre poste. le libérer pour valider l'enregistrement.", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R10 : monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET nOkVol = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Volume maximum du contrat dépassé. Volume apporté : [rVolApporte] Volume contrat [rVolMaxcontrat].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R11 : monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET nOkAlc = 2", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Alcool maximum du contrat dépassé!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R12 : monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET (bDegOlb OU SAI_DEGRE > 0) ET (SAI_DEGRE < rDegMinContrat OU 0 < rDegMaxContrat < SAI_DEGRE)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    // SAI_DEGRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : D'après le contrat, le degré doit être [sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R13 : CMB_ZoneViti = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_ZoneViti laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Zone obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R14 : SCMB_Transporteur = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Transporteur obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R15 : SCMB_Produit = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Produit obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R16 : SAI_NUM_DOC_ACCOMPAGNEMENT = 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // SAI_NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("N° document d'accompagnement obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R17 : bApportSolide ET SAI_POIDSNET <= 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    // SAI_POIDSNET laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Poids net obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R18 : PAS (bApportSolide) ET SAI_VOLUME <= 0", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    // SAI_VOLUME laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Volume obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTS/Actualiser_Feux/R19 : gclFiche:sRenvoyerModeFenetre() ~~ \"creation\" ET SAI_NUM_ApportNumerique > 0 ET Renvoie_NumTicket_Existe(SAI_NUM_ApportNumerique, SCMB_Site, Variables.nCampagneEnCours)", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // SAI_NUM_ApportNumerique laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("NUEMPA").isVisible()) await ecran.getByTestId("NUEMPA").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSBRUT").isVisible()) await ecran.getByTestId("SAI_POIDSBRUT").fill("1");
    if (await ecran.getByTestId("SAI_TARE").isVisible()) await ecran.getByTestId("SAI_TARE").fill("1");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_ADHERENT").isVisible()) await ecran.getByTestId("INT_ADHERENT").check();
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_SiteApporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUEMPD").isVisible()) await ecran.getByTestId("NUEMPD").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_TypeVin").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_TypeVin").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_ZoneViti").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ZoneViti").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_BureauAccompagnement : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    {
      const choix = ecran.getByTestId("Combo_ApporteursCode").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_ApporteursCode").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Combo_ApporteursRaisonSociale : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique_THEO").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGREA").isVisible()) await ecran.getByTestId("SAI_DEGREA").fill("1");
    if (await ecran.getByTestId("INT_FLAGCONTRATTERMINE").isVisible()) await ecran.getByTestId("INT_FLAGCONTRATTERMINE").check();
    if (await ecran.getByTestId("FLAG_FICTIF").isVisible()) await ecran.getByTestId("FLAG_FICTIF").check();
    if (await ecran.getByTestId("ID_REPARTION").isVisible()) await ecran.getByTestId("ID_REPARTION").fill("1");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : N° de ticket : [SAI_NUM_ApportNumerique] déjà existant pour le site : [SCMB_Site.Combo_MC..ValeurAffichée] sur la campagne : [Variables.nCampagneEnCours].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    await page.locator("[data-ecran=\"Table_APPORTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_LIBELLE_ZONEVITI").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
