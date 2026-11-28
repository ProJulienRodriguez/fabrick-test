import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Operation_Inventaire (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L2 — Opérations de cave] Fen_Operation_Inventaire (« Opération de manquant/inventaire »)", () => {
  test("Valider — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : création OPERATIONS_ENTETES.
    // Écriture attendue : modification COMPTEURS_ALCOOL.
  });

  test("Valider — règle Fen_Operation_Inventaire/RAD_VALIDE/R1 : PAS FeuxTricolores.Controle_Feux(Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_Operation_Inventaire/RAD_VALIDE/R2 : Dialogue(\"Confirmez-vous la validation de l'opération ?\") = 2", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous la validation de l'opération ?", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R1 : PAS Datevalide(dDateHeureOp..PartieDate)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R2 : Datevalide(dDateHeureOp..PartieDate) ET PAS Controle_DepotDRM(:m_AAAAMM)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : D.R.M de [sMois] [Gauche(:m_AAAAMM, 4)] déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R3 : PAS heureValide(dDateHeureOp..PartieHeure) OU dDateHeureOp..PartieHeure = repete(0, 9)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R4 : SansEspace(:LIBELLE_OPERATION) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R5 : IDTYPE_OPERATION = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R6 : :IDSITES_DISTILLERIES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R7 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R8 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET PAS (:tTab_Lignes_En_Sorties..Occurrence = 0) ET PAS bOk", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R9 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET Droite(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"DateManquant\"), 4) <> Droite(:m_DATE_MVT..PartieDate, 4)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Jour et mois de l'opération : [DateVersChaîne(:m_DATE_MVT..PartieDate, "JJ/MM")] ne correspondent pas au paramétrage du jour et mois de manquant : [DateVersChaîne(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R10 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R11 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R12 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R13 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R14 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R15 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R16 : :m_IDTYPE_OPERATION = nOperation_Achat ET :IDFOURNISSEURS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R17 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R18 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R19 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R20 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R21 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R22 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R23 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R24 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R25 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R26 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R27 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R28 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R29 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R30 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R31 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_volume_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R32 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R33 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R34 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R35 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R36 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R37 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R38 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_VOLUME_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R39 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R40 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R41 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R42 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R43 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R44 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R45 : :m_IDTYPE_OPERATION = nOperation_Regularisation ET :tTab_Lignes_En_Entrees..Occurrence = 0 ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R46 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R47 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R48 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R49 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R50 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET PAS (:IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE) ET :m_CODE_SOUS_ENTREPOSITAIRE <> :m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Sous entrepositaire : '[:m_CODE_SOUS_ENTREPOSITAIRE]' différent du sous entrepositaire externe : '[:m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE]'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R51 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R52 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R53 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R54 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R55 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDCLIENTS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R56 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R57 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R58 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Cl_Operation_Generique/Controle_Operation/R59 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_REGIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Commencer la saisie — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK_ENTETE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Commencer la saisie — règle Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R1 : MonOperation:IDSITES_DISTILLERIES < 1", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK_ENTETE").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Commencer la saisie — règle Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R2 : MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0 ET Dialogue(\"Une opération de Manquant/Inventaire existe déjà pour : Le mois de : %1 Le site apporteur : %2 Le sous entrepositaire : %3 Opération N° %4 Confirmez-vous la reprise de saisie de cette opération ?\", DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + \"01\", \"Mmmm\") + \" \" + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4), MonOperation.LIBELLE_SITE, sLibelle_Sous_Entrepositaire, sNUM_OPERATION) = 1 ET PAS MonOperation:Charge_Operation(nIDOPERATIONS_ENTETES, Vrai)", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    await ecran.getByTestId("BtnOK_ENTETE").click();
    await expect(page.getByText("Opération en cours de modification sur un autre poste", { exact: false }).first()).toBeVisible();
  });

  test("Commencer la saisie — règle Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R3 : MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0 ET Dialogue(\"Une opération de Manquant/Inventaire existe déjà pour : Le mois de : %1 Le site apporteur : %2 Le sous entrepositaire : %3 Opération N° %4 Confirmez-vous la reprise de saisie de cette opération ?\", DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + \"01\", \"Mmmm\") + \" \" + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4), MonOperation.LIBELLE_SITE, sLibelle_Sous_Entrepositaire, sNUM_OPERATION) = 2", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK_ENTETE").click();
    // Message calculé à l'origine : Une opération de Manquant/Inventaire existe déjà pour : Le mois de : [DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + "01", "Mmmm") + " " + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4)] Le site apporteur : [MonOperation.LIBELLE_SITE] Le sous entrepositaire : [sLibelle_Sous_Entrepositaire] Opération N° [sNUM_OPERATION] Confirmez-vous la reprise de saisie de cette opération ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Commencer la saisie — règle Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R4 : PAS (MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0) ET Dialogue(\"Confirmez-vous le début d'inventaire pour : Site apporteur : %1 Sous entrepositaire : %2\", MonOperation:LIBELLE_SITE, sLibelle_Sous_Entrepositaire) = 2", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BtnOK_ENTETE").click();
    // Message calculé à l'origine : Confirmez-vous le début d'inventaire pour : Site apporteur : [MonOperation:LIBELLE_SITE] Sous entrepositaire : [sLibelle_Sous_Entrepositaire].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-manquant-inventaire");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
