import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_RepartitionCaveGroupement (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] Fen_RepartitionCaveGroupement (« Répartition Cave-groupement »)", () => {
  test("Aucun — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Aucun").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R1 : CMB_IDAPPORT_TYPE..ValeurMémorisée < 1", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_IDAPPORT_TYPE laissé vide : la règle doit se déclencher.
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Aucun").click();
    await expect(page.getByText("Type d'apport non sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R2 : TableOccurrence(Table_tTabGroupement) = 0", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Aucun").click();
    await expect(page.getByText("Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition", { exact: false }).first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R3 : monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Aucun").click();
    // Message calculé à l'origine : Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R4 : monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Aucun").click();
    // Message calculé à l'origine : Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R5 : monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0)", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Aucun").click();
    // Message calculé à l'origine : Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R6 : monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Aucun").click();
    await expect(page.getByText("Présence de tickets sans alcool puissance dans la répartition.", { exact: false }).first()).toBeVisible();
  });

  test("Aucun — règle Fen_RepartitionCaveGroupement/controles_champs/R7 : bOk = Faux", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_IDAPPORT_TYPE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_IDAPPORT_TYPE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Aucun").click();
    await expect(page.getByText("Aucun Groupement/Cave n'a été sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Tous").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").last();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_IDAPPORT_TYPE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : création APPORTS.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
  });

  test("Valider — règle Fen_RepartitionCaveGroupement/RAD_VALIDE/R1 : PAS FeuxTricolores.Controle_Feux(Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_RepartitionCaveGroupement/RAD_VALIDE/R2 : Dialogue(\"Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?\") = 2", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fen_RepartitionCaveGroupement/RAD_VALIDE/R3 : HErreurBlocage() = Vrai ET OuiNon(\"Le verrouillage des apports a échoué\", \"Un autre poste doit être en train de travailler sur les apports\", \"Voulez vous réessayer?\") <> Oui", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_RepartitionCaveGroupement/RAD_VALIDE/R4 : MonGroupe:bSel ET Verifier_Groupe_Sans_FrAgri(MonGroupe, monRejetRepartition, nNiveauRejet) ET PAS Procedures_Globales_ClientX.ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, nIdApport)", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_IDAPPORT_TYPE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Transporteur : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("Répartition Cave/Groupement Opération annulée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("sLIBELLE_SITES_DISTILLERIES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
