import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_CreationApports (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] FEN_CreationApports (« FEN_CreationApports »)", () => {
  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R1 : gauche(SAI_Dateapport, 6) <> gauche(gdate, 6)", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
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
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_SaisieEmpreinte").isVisible()) await ecran.getByTestId("INT_SaisieEmpreinte").check();
    // SAI_Dateapport laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le mois et l'année de l'apport ne correspond au mois et année en cours", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R2 : SCMB_SiteDisti <= 0", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_Dateapport").isVisible()) await ecran.getByTestId("SAI_Dateapport").fill("2026-01-01");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Site d'apport obligatoire", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R3 : SCMB_ApportType <= 0", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_Dateapport").isVisible()) await ecran.getByTestId("SAI_Dateapport").fill("2026-01-01");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type d'apport obligatoire", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R4 : PAS (SCMB_ApportType <= 0) ET PAS (SEL_TypeMLV DANS (\"M\", \"L\", \"V\", \"S\", \"F\"))", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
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
    // SEL_TypeMLV laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_SaisieEmpreinte").isVisible()) await ecran.getByTestId("INT_SaisieEmpreinte").check();
    if (await ecran.getByTestId("SAI_Dateapport").isVisible()) await ecran.getByTestId("SAI_Dateapport").fill("2026-01-01");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Type de produit obligatoire", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R5 : PAS (SCMB_ApportType <= 0) ET renvoi_periode_apport_valide(SCMB_ApportType.Combo_MC, SAI_Dateapport) = Faux", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // Combo_MC laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Saisie_MC").isVisible()) await ecran.getByTestId("Saisie_MC").fill("Essai");
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_SaisieEmpreinte").isVisible()) await ecran.getByTestId("INT_SaisieEmpreinte").check();
    // SAI_Dateapport laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Date d'apport en dehors des périodes paramétrées dans le type d'apport", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle FEN_CreationApports/controles_champs/R6 : PAS DateValide(SAI_Dateapport)", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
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
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_SaisieEmpreinte").isVisible()) await ecran.getByTestId("INT_SaisieEmpreinte").check();
    // SAI_Dateapport laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Date d'apport obligatoire", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Actualiser — règle Ecrans/LibelleRougeSiErreur/R1 : position({sChampLib, indChamp}..Libellé, \"*\") <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("Combo_MC").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Combo_MC").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // SEL_TypeMLV : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_Dateapport").isVisible()) await ecran.getByTestId("SAI_Dateapport").fill("2026-01-01");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Le libellé ne contient pas \"*\" !", { exact: false }).first()).toBeVisible();
  });

  // FEN_CreationApports reçoit monEnregApports (Enregistrement de APPORTS) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Nouveau (Inser), puis retirer `fixme`.
  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/creation-apports");
    const ecran = page.locator("[data-ecran=\"FEN_CreationApports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
