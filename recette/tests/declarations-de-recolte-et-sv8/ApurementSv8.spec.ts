import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_ApurementSV8 (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L10 — Déclarations de récolte et SV8] Fen_ApurementSV8 (« Fen_ApurementSV8 »)", () => {
  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]")).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R1 : Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] alcool obtenu saisi sans apports.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R2 : PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] non saisi malgré la présence d'apports!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R3 : PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] degré à affecter.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R4 : PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] en dehors de la zone cible.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R5 : monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R6 : monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R7 : monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R8 : monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R9 : Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R10 : Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R11 : monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib]: la répartition de l'alcool obtenu doit être effectuée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R12 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] : Alcool puissance < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R13 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] : Alcool obtenu < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R14 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    // Message calculé à l'origine : [sLib] : Alcool obtenu < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R15 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Tous les apporteurs apurent", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R16 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Présence d'apporteurs sans SV8", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R17 : PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Certains apporteurs n'apurent pas", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R18 : nIdSiteDistillerieTravail > 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible si un seul site sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R19 : PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R20 : PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R21 : FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Alcool obtenu OK", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R22 : PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Anomalies sur l'alcool obtenu", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R23 : FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Transferts OK", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R24 : PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Anomalies sur les transferts", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R25 : FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Degrés affectés OK (présence de degrés non analysés)", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R26 : FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Degrés affectés OK", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R27 : PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Il reste des degrés non affectés", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R28 : FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Transferts OK", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R29 : PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux))", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Répartition de l'alcool obtenu à effectuer", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — règle Fen_ApurementSV8/controles_champs/R30 : monApurement:EstModifie(Vrai, Faux, Faux)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsEntree").click();
    await expect(page.getByText("Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu", { exact: false }).first()).toBeVisible();
  });

  test("Bouton — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DetailTrsSortie").click();
    await expect(page.locator("[data-ecran=\"FEN_ApurSV8_ModifTransfert\"]")).toBeVisible();
  });

  test("Enregistrer — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle Fen_ApurementSV8/Enreg_AlcoolObtenu/R1 : PAS monApurement:bAlcoolObtenuModifie()", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur l'alcool obtenu", { exact: false }).first()).toBeVisible();
  });

  test("Enregistrer — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enregistrer — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Enregistrer — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Enregistrer — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAlcoolObtenu").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Détail(s) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (2)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_EnregistrerTransferts").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification APPORT_TRANSFERT_REPARTITION.
    // Écriture attendue : suppression APPORT_TRANSFERT_REPARTITION.
    // Écriture attendue : création APPORT_TRANSFERT_REPARTITION.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle Fen_ApurementSV8/Enreg_Transferts/R1 : PAS monApurement:bTransfertsModifies()", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerTransferts").click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur les transferts", { exact: false }).first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal (2)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter le degré — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AffecterDegre").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter le degré — règle Fen_ApurementSV8/Affecter_Degre/R1 : SAI_Degre = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    // SAI_Degre laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_AffecterDegre").click();
    await expect(page.getByText("Aucun degré n'est saisi !", { exact: false }).first()).toBeVisible();
  });

  test("Affecter le degré — règle Fen_ApurementSV8/Affecter_Degre/R2 : TableSelect(Table_tabDetailMLVSite) <= 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    await ecran.getByTestId("BTN_AffecterDegre").click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Affecter le degré — règle Fen_ApurementSV8/Affecter_Degre/R3 : tabDemandes..Occurrence = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    await ecran.getByTestId("BTN_AffecterDegre").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("Aucune ligne affectable n'a été sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Affecter le degré — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    await ecran.getByTestId("BTN_AffecterDegre").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (3)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_EnregistrerDegre").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : modification apports.
  });

  test("Enregistrer — règle Fen_ApurementSV8/Enreg_degres/R1 : PAS monApurement:bDegreModifies()", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerDegre").click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur les degrés", { exact: false }).first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AffecterAlcoolObtenu").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — règle Fen_ApurementSV8/Affecter_AlcoolObtenu/R1 : TableSelect(Table_tabDetailMLVSite) <= 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AffecterAlcoolObtenu").click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — règle Fen_ApurementSV8/Affecter_AlcoolObtenu/R2 : tabDemandes..Occurrence = 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AffecterAlcoolObtenu").click();
    await expect(page.getByText("Aucune ligne affectable n'a été sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (4)", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_EnregistrerAffectationObtenu").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification ALCOOL_OBTENU.
    // Écriture attendue : création ALCOOL_OBTENU.
  });

  test("Enregistrer — règle Fen_ApurementSV8/Enreg_AffectationObtenu/R1 : PAS monApurement:bAffectationlObtenuModifie()", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerAffectationObtenu").click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu", { exact: false }).first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal (3)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : BTN_EnregistrerCTRSV8 n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Enregistrer — cas nominal (5)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerCTRSV8").click();
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle Fen_ApurementSV8/Enreg_AjustementSV8/R1 : PAS monApurement:bAjustementsEffectues()", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_EnregistrerCTRSV8").click();
    await expect(page.getByText("Aucun ajustement n'a été effectué", { exact: false }).first()).toBeVisible();
  });

  test("Ajustement de l'obtenu — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AjusteObtenu").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
  });

  test("Ajustement de l'obtenu — règle Fen_ApurementSV8/Ajuster_Apporteur/R1 : TableSelect(Table_tabApporteurs) <= 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AjusteObtenu").click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Ajustement de l'obtenu — règle Fen_ApurementSV8/Ajuster_Apporteur/R2 : Table_tabApporteurs[nIndice].rDiffALCP_SV8 < 0 ET ouinon(\"L'alcool puissance est inférieur au volume SV8 !\", \"L'apporteur ne pourra pas apurer le SV8 sans forcer l'apurement!\", \"Procéder tout de même à l'ajustement?\") <> oui", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_PrctMaxObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMaxObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_PrctMinObtenu").isVisible()) await ecran.getByTestId("SAI_PrctMinObtenu").fill("Essai");
    if (await ecran.getByTestId("SAI_Degre").isVisible()) await ecran.getByTestId("SAI_Degre").fill("Essai");
    if (await ecran.getByTestId("INT_AffecterNonAnalyses").isVisible()) await ecran.getByTestId("INT_AffecterNonAnalyses").check();
    if (await ecran.getByTestId("INT_AffecterFictifs").isVisible()) await ecran.getByTestId("INT_AffecterFictifs").check();
    await ecran.getByTestId("BTN_AjusteObtenu").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal (4)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (5)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (5)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Entrant").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants — règle Fen_ApurementSV8/Affecter_Transferts/R1 : TableSelect(Table_tabDetailMLVSite) <= 0", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Entrant").click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).first()).toBeVisible();
  });

  test("Affecter les transferts entrants — règle Fen_ApurementSV8/Affecter_Transferts/R2 : OuiNon(\"Vous allez affecter les apports aux transferts \" + sTitreTransfert + \" sélectionnés\" + RC + \"Toutes les affectations existantes sur les transferts concernés vont être perdues\" + RC + \"Continuer?\") <> Oui", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Entrant").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts sortants — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Sortant").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants et sortants — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Tous").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal (5)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (6)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (6)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal (6)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal (7)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (7)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-ecran=\"Fen_ApurementSV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Site").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
