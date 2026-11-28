import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_ApurSV8_ModifTransfert (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L10 — Déclarations de récolte et SV8] FEN_ApurSV8_ModifTransfert (« FEN_ApurSV8_ModifTransfert »)", () => {
  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle FEN_ApurSV8_ModifTransfert/AjouterSelection/R1 : TableSelect(Table_tabApportsAffectables) <= 0", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    await expect(page.getByText("Aucune ligne sélectionnée!", { exact: false }).first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle clAPPORT_TRANSFERT_ApurementSV8/RechercheApportsAffectables/R1 : TableauCherche(:monApurementSV8:tabApportsGlobal, tcLinéairePremier, \"m_IDSITES_DISTILLERIES;m_IDPRODUITS\", :m_IDSITES_DISTILLERIES_ORIGINE, m_IDPRODUITS) = -1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    await expect(page.getByText("Il n'y a pas d'apports affectable pour les transferts de ce site.", { exact: false }).first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Ajouter des apports — règle FEN_ApurSV8_ModifTransfert/controles_champs/R1 : TableauCherche(tabTransferts, tcLinéairePremier, \"m_IDAPPORT_TRANSFERT\", Table_tabTransferts[nLigne].m_IDAPPORT_TRANSFERT) > 0 ET PAS (tabTransferts[nIndice]:CtrlApportsAffectes())", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterApports").click();
    // Message calculé à l'origine : Transfert "[tabTransferts[nIndice]:m_LIBELLE]" du [DateVersChaîne(tabTransferts[nIndice]:m_DATE_MVT..PartieDate)] pas totalement affecté.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Retirer les apports — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_RetirerApports").click();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Retirer les apports — règle FEN_ApurSV8_ModifTransfert/RetirerSelection/R1 : TableSelect(Table_tabApportsLies) <= 0", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_RetirerApports").click();
    await expect(page.getByText("Aucune ligne sélectionnée!", { exact: false }).first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_ApurSV8_ModifTransfert reçoit tabTransferts (tableau de clAPPORT_TRANSFERT_ApurementSV8 dynamiques) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Détail trs entrée, puis retirer `fixme`.
  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORT_TRANSFERT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
