import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Import_Apport (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L18 — Imports de données] Fen_Import_Apport (« Importation des apports »)", () => {
  test("BTN_SEL — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    const choixFichier = page.waitForEvent('filechooser', { timeout: 10000 });
    await ecran.getByTestId("BTN_SEL").click();
    await (await choixFichier).setFiles({ name: 'essai.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 essai') });
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : fSélecteur (ouverture d'un fichier) (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/controles_champs/R1 : MaFenêtre..Plan = 3 ET PAS DateValide(Sai_du)", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sai_du laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("La date de début n'est pas renseignée !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/controles_champs/R2 : MaFenêtre..Plan = 3 ET PAS DateValide(Sai_au)", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    // Sai_au laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("La date de fin n'est pas renseignée !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/controles_champs/R3 : MaFenêtre..Plan = 3 ET Sél_BaseWinstar[1] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit(\"Apports[Préférences]\", \"WinstarFic1\"))", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le fichier de l'application quai Winstar n°1 n'est pas accessible !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/controles_champs/R4 : MaFenêtre..Plan = 3 ET Sél_BaseWinstar[2] ET PAS fFichierExiste(Composant_Parametres.Parametre_Lit(\"Apports[Préférences]\", \"WinstarFic2\"))", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le fichier de l'application quai Winstar n°2 n'est pas accessible !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/Controles_Plan1/R1 : monModeleImport:Donne_ElementDetail(sNomChampAssocie, monDetailModele) ET monDetailModele.m_ASaisir ET PAS (bSaisie)", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : [monDetailModele:sLibelleChamp] n'a pas été saisi !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/Controles_Plan1/R2 : CMB_ModeleImport <= 0", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ModeleImport laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Modèle d'import obligatoire !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/Controles_Plan1/R3 : PAS (CMB_ModeleImport <= 0) ET PAS (monModeleImport:ControleViable(maGestionFeux))", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ModeleImport laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le modèle choisi n'est pas correctement configuré !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/Controles_Plan1/R4 : SC_SelecteurFichier ~~ \"\"", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Pas de fichier sélectionné !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Fen_Import_Apport/Controles_Plan1/R5 : PAS (SC_SelecteurFichier ~~ \"\") ET PAS fFichierExiste(SC_SelecteurFichier)", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le fichier sélectionné n'existe pas !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R1 : monDetail:m_ValeurDefaut <> \"\" ET PAS bDefautOk", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : Valeur par défaut du champ [monDetail:sLibelleChamp] incorrecte.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R2 : monDetail:bObligatoire ET PAS monDetail:DoitExister()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : Paramétrage du champ [monDetail:slibellechamp] obligatoire.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R3 : nNbApporteur = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Identification de l'apporteur (code ou CVI) obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R4 : nNbApporteur = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R5 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R6 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le poids brut est paramétré mais pas la tare", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R7 : (:tabDetail[:nIndicebrut]:DoitExister() OU :tabDetail[:nIndiceTare]:DoitExister() OU :tabDetail[:nIndicenet]:DoitExister()) ET PAS :tabDetail[:nIndiceBrut]", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("La tare est paramétrée mais pas le poids brut", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R8 : PAS bPoidsOK ET PAS :tabDetail[:nIndiceBrut]:DoitExister()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Aucun poids, ni le volume ne sont paramétrés", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ControleViable/R9 : :Donne_ElementDetail(APPORTS.NUM_ApportNumerique..Nom, monDetailNumero) ET PAS (monDetailNumero:m_ValeurDefaut ~= \"\") ET val(monDetailNumero:m_ValeurDefaut) <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("Le numéro par défaut doit être supérieur à 0 !", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("BTN_SEL — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("CMB_ModeleImport").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("CMB_ModeleImport").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    await ecran.getByTestId("BTN_SEL").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // Btn_Retour est sur le plan 2 de la fenêtre d'origine : Btn_Suivant l'affiche d'abord.
    await ecran.getByTestId("Btn_Suivant").first().click();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Retour").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ModeleImport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Suivant").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Suivant — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R1 : :m_Format = nFormatImportExcel", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    await expect(page.getByText("pas encore, développé", { exact: false }).first()).toBeVisible();
  });

  test("Suivant — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichier/R2 : PAS (:m_Format = nFormatImportLargeurFixe OU :m_Format = nFormatImportDelimite) ET PAS (:m_Format = nFormatImportExcel) ET PAS (:m_Format = nFormatWinstar)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : cas [:m_Format] inattendu.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/ImporterFichierTexte/R1 : PAS (fOuvre(sCheminFichier) <> -1)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Suivant — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Suivant").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Etat").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal (2)", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ModeleImport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Suivant1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider — cas nominal", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // BtnOK est sur le plan 2 de la fenêtre d'origine : Btn_Suivant l'affiche d'abord.
    await ecran.getByTestId("Btn_Suivant").first().click();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    // CMB_ModeleImport : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // CMB_ZoneViti : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CMB_TypeVin : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_NUM_ApportNumerique").isVisible()) await ecran.getByTestId("SAI_NUM_ApportNumerique").fill("1");
    if (await ecran.getByTestId("SAI_DATE").isVisible()) await ecran.getByTestId("SAI_DATE").fill("2026-01-01");
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    if (await ecran.getByTestId("SAI_DEGRE").isVisible()) await ecran.getByTestId("SAI_DEGRE").fill("Essai");
    if (await ecran.getByTestId("INT_FLAGANALYSE").isVisible()) await ecran.getByTestId("INT_FLAGANALYSE").check();
    if (await ecran.getByTestId("INT_TRANSPORT_ADHERENT").isVisible()) await ecran.getByTestId("INT_TRANSPORT_ADHERENT").check();
    // Combo_MC : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Sél_BaseWinstar : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Sai_du").isVisible()) await ecran.getByTestId("Sai_du").fill("Essai");
    if (await ecran.getByTestId("Sai_au").isVisible()) await ecran.getByTestId("Sai_au").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : création apports.
  });

  test("Valider — règle Fen_Import_Apport/RAD_VALIDE/R1 : ouinon(\"Valider l'import des tickets valides?\") <> Oui", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // BtnOK est sur le plan 2 de la fenêtre d'origine : Btn_Suivant l'affiche d'abord.
    await ecran.getByTestId("Btn_Suivant").first().click();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/Valider_Import/R1 : PAS HTransactionDébut()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // BtnOK est sur le plan 2 de la fenêtre d'origine : Btn_Suivant l'affiche d'abord.
    await ecran.getByTestId("Btn_Suivant").first().click();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Importation d'apports Erreur à l'ouverture de la transaction [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Valider — règle clMODELE_IMPORTAPPORT_ENTETE_BDD/Valider_Import/R2 : monApport:nEtat = 0 ET PAS HAjoute(apports)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    // BtnOK est sur le plan 2 de la fenêtre d'origine : Btn_Suivant l'affiche d'abord.
    await ecran.getByTestId("Btn_Suivant").first().click();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Importation d'apports Erreur lors de l'écriture de l'apport ligne [monApport:nLigne].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apports");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_NUM_ApportNumerique").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
