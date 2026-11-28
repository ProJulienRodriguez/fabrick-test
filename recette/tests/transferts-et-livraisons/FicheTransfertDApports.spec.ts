import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_apport_transfert (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L1 — Transferts et livraisons] Fiche_apport_transfert (« Fiche transfert d'apports »)", () => {
  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R1 : SAI_LIBELLE ~= \"\"", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    // SAI_LIBELLE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Libellé obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R2 : CMB_IDAPPORT_TYPE <= 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_IDAPPORT_TYPE laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type d'apport obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R3 : PAS DateheureValide(dDateHeureTest)", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Date du transfert incorrecte", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R4 : CMB_SiteOrigine <= 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_SiteOrigine laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site d'origine obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R5 : CMB_SiteDestination <= 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_SiteDestination laissé vide : la règle doit se déclencher.
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site de destination obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R6 : CMB_SiteDestination > 0 ET CMB_SiteDestination = CMB_SiteOrigine", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_SiteOrigine laissé vide : la règle doit se déclencher.
    // CMB_SiteDestination laissé vide : la règle doit se déclencher.
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Les sites d'origine et de destination doivent être différents", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R7 : CMB_Produits <= 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Produit obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R8 : PAS (CMB_Produits <= 0) ET HNbEnr(REQ_ProduitsPoidsVolumeDispo) = 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Produit non autorisé pour ce type d'apport!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R9 : PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresSolide OU monProduit.TypeMLV = sTypeProduitMLVA_Marcs) ET SAI_POIDSNET = 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    // SAI_POIDSNET laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Poids net obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R10 : PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresSolide OU monProduit.TypeMLV = sTypeProduitMLVA_Marcs) ET PAS (SAI_POIDSNET = 0) ET PAS (arrondi(SAI_POIDSNET) = arrondi(REQ_ProduitsPoidsVolumeDispo.POIDSNET)) ET arrondi(SAI_POIDSNET) > arrondi(REQ_ProduitsPoidsVolumeDispo.POIDSNET)", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    // SAI_POIDSNET laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le poids saisi est supérieur au poids disponible pour ce produit!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R11 : PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresFluide OU monProduit.TypeMLV = sTypeProduitMLVA_Lies OU monProduit.TypeMLV = sTypeProduitMLVA_Vins) ET SAI_VOLUME = 0", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    // SAI_VOLUME laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Volume obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R12 : PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresFluide OU monProduit.TypeMLV = sTypeProduitMLVA_Lies OU monProduit.TypeMLV = sTypeProduitMLVA_Vins) ET PAS (SAI_VOLUME = 0) ET PAS (Arrondi(SAI_VOLUME, 4) = Arrondi(REQ_ProduitsPoidsVolumeDispo.VOLUME, 4)) ET Arrondi(SAI_VOLUME, 4) > Arrondi(REQ_ProduitsPoidsVolumeDispo.VOLUME, 4)", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    // SAI_VOLUME laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    // CMB_Produits laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le volume saisi est supérieur au volume disponible pour ce produit!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R13 : SAI_Degre = 0 _ET_ Apports_Procedures.Renvoyer_Produit_Est_un_Liquide(monProduit.TypeMLV)", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    // SAI_Degre laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Degré obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R14 : SAI_alcp = 0 _ET_ Apports_Procedures.Renvoyer_Produit_Est_un_Liquide(monProduit.TypeMLV)", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    // SAI_ALCP laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Alcool puissance obligatoire!", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R15 : SAI_NUM_TIMBRE ~= \"\"", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    // SAI_NUM_TIMBRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("N° de timbre absent", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_apport_transfert/Actualiser_Feux/R16 : SAI_NUM_DOC_ACCOMPAGNEMENT ~= \"\"", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    // SAI_NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("N° d'accompagnement absent", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R1 : PAS Datevalide(dDateHeureOp..PartieDate)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R2 : Datevalide(dDateHeureOp..PartieDate) ET PAS Controle_DepotDRM(:m_AAAAMM)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : D.R.M de [sMois] [Gauche(:m_AAAAMM, 4)] déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R3 : PAS heureValide(dDateHeureOp..PartieHeure) OU dDateHeureOp..PartieHeure = repete(0, 9)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R4 : SansEspace(:LIBELLE_OPERATION) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R5 : IDTYPE_OPERATION = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R6 : :IDSITES_DISTILLERIES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R7 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R8 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET PAS (:tTab_Lignes_En_Sorties..Occurrence = 0) ET PAS bOk", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R9 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET Droite(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"DateManquant\"), 4) <> Droite(:m_DATE_MVT..PartieDate, 4)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Jour et mois de l'opération : [DateVersChaîne(:m_DATE_MVT..PartieDate, "JJ/MM")] ne correspondent pas au paramétrage du jour et mois de manquant : [DateVersChaîne(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R10 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R11 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R12 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R13 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R14 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R15 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R16 : :m_IDTYPE_OPERATION = nOperation_Achat ET :IDFOURNISSEURS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R17 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R18 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R19 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R20 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R21 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R22 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R23 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R24 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R25 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R26 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R27 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R28 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R29 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R30 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R31 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_volume_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R32 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R33 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R34 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R35 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R36 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R37 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R38 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_VOLUME_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // CMB_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_Recette : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_DATE_MVT").isVisible()) await ecran.getByTestId("SAI_DATE_MVT").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    if (await ecran.getByTestId("OBSERVATION").isVisible()) await ecran.getByTestId("OBSERVATION").fill("Essai");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("Int_GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("NUM_TICKET").isVisible()) await ecran.getByTestId("NUM_TICKET").fill("Essai");
    if (await ecran.getByTestId("DATE_ARRIVEE").isVisible()) await ecran.getByTestId("DATE_ARRIVEE").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("FLAGFACTURETRANSPORTEUR").check();
    if (await ecran.getByTestId("NUMFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("NUMFACTURETRANSPORTEUR").fill("Essai");
    if (await ecran.getByTestId("DATEFACTURETRANSPORTEUR").isVisible()) await ecran.getByTestId("DATEFACTURETRANSPORTEUR").fill("2026-01-01");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R39 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R40 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R41 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R42 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R43 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R44 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R45 : :m_IDTYPE_OPERATION = nOperation_Regularisation ET :tTab_Lignes_En_Entrees..Occurrence = 0 ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R46 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R47 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R48 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R49 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R50 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET PAS (:IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE) ET :m_CODE_SOUS_ENTREPOSITAIRE <> :m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Sous entrepositaire : '[:m_CODE_SOUS_ENTREPOSITAIRE]' différent du sous entrepositaire externe : '[:m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE]'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R51 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R52 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R53 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R54 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R55 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDCLIENTS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R56 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R57 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R58 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Cl_Operation_Generique/Controle_Operation/R59 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_REGIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteOrigine").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteOrigine").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("CMB_SiteDestination").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_SiteDestination").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_LIBELLE").isVisible()) await ecran.getByTestId("SAI_LIBELLE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_TIMBRE").isVisible()) await ecran.getByTestId("SAI_NUM_TIMBRE").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("SAI_NUM_DOC_ACCOMPAGNEMENT").fill("Essai");
    if (await ecran.getByTestId("SAI_POIDSNET").isVisible()) await ecran.getByTestId("SAI_POIDSNET").fill("1");
    if (await ecran.getByTestId("SAI_VOLUME").isVisible()) await ecran.getByTestId("SAI_VOLUME").fill("1");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("1");
    if (await ecran.getByTestId("SAI_ALCP").isVisible()) await ecran.getByTestId("SAI_ALCP").fill("1");
    {
      const choix = ecran.getByTestId("CMB_Produits").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_Produits").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-ecran=\"Fiche_apport_transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
