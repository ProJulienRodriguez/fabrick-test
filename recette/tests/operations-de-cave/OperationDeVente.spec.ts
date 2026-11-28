import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Operation_Vente (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L2 — Opérations de cave] Fen_Operation_Vente (« Opération de vente »)", () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.locator("[data-ecran=\"Table_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R1 : PAS Datevalide(dDateHeureOp..PartieDate)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R2 : Datevalide(dDateHeureOp..PartieDate) ET PAS Controle_DepotDRM(:m_AAAAMM)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : D.R.M de [sMois] [Gauche(:m_AAAAMM, 4)] déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R3 : PAS heureValide(dDateHeureOp..PartieHeure) OU dDateHeureOp..PartieHeure = repete(0, 9)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R4 : SansEspace(:LIBELLE_OPERATION) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R5 : IDTYPE_OPERATION = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R6 : :IDSITES_DISTILLERIES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R7 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R8 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET PAS (:tTab_Lignes_En_Sorties..Occurrence = 0) ET PAS bOk", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R9 : :m_IDTYPE_OPERATION = nOperation_Inventaire ET Droite(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"DateManquant\"), 4) <> Droite(:m_DATE_MVT..PartieDate, 4)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Jour et mois de l'opération : [DateVersChaîne(:m_DATE_MVT..PartieDate, "JJ/MM")] ne correspondent pas au paramétrage du jour et mois de manquant : [DateVersChaîne(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R10 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R11 : :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R12 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R13 : :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R14 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R15 : :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R16 : :m_IDTYPE_OPERATION = nOperation_Achat ET :IDFOURNISSEURS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R17 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R18 : :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R19 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Sorties..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R20 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R21 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R22 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R23 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R24 : :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R25 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R26 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R27 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R28 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R29 : :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R30 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R31 : :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_volume_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R32 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R33 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R34 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R35 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R36 : :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R37 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R38 : :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_VOLUME_APRES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R39 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R40 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R41 : :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R42 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Entrees..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R43 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R44 : :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :NUM_TIMBRE = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R45 : :m_IDTYPE_OPERATION = nOperation_Regularisation ET :tTab_Lignes_En_Entrees..Occurrence = 0 ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R46 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R47 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R48 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :IDSITES_DISTILLERIES_EXTERNE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R49 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R50 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET PAS (:IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE) ET :m_CODE_SOUS_ENTREPOSITAIRE <> :m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Sous entrepositaire : '[:m_CODE_SOUS_ENTREPOSITAIRE]' différent du sous entrepositaire externe : '[:m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE]'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R51 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R52 : :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R53 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Entrees..Occurrence > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R54 : :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Sorties..Occurrence = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R55 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDCLIENTS = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // IDCLIENTS laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R56 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R57 : :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = \"\" ET :NUM_DOC_ACCOMPAGNEMENT = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // NUM_TIMBRE laissé vide : la règle doit se déclencher.
    // NUM_DOC_ACCOMPAGNEMENT laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R58 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_SORTIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    // IDTYPE_SORTIE laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Cl_Operation_Generique/Controle_Operation/R59 : :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_REGIE = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // IDTYPE_REGIE laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDCLIENTS").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDCLIENTS").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    {
      const choix = ecran.getByTestId("IDTYPE_SORTIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_SORTIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByTestId("IDTYPE_REGIE").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDTYPE_REGIE").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Ajouter").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Enlever").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fen_Operation_Vente/Supprimer_Selection/R1 : Dialogue(\"Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3\", nIndex, Table_OPERATIONS_LIGNES[nIndex].CODE_PRODUIT, Table_OPERATIONS_LIGNES[nIndex].QTE) = 2", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCLIENTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    // IDTYPE_SORTIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDTYPE_REGIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("Btn_Enlever").click();
    // Message calculé à l'origine : Confirmez-vous la suppression de la ligne N° : [nIndex] Produit : [Table_OPERATIONS_LIGNES[nIndex].CODE_PRODUIT] Quantité : [Table_OPERATIONS_LIGNES[nIndex].QTE].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCLIENTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    // IDTYPE_SORTIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDTYPE_REGIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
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
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Écriture attendue : création OPERATIONS_ENTETES.
    // Écriture attendue : modification COMPTEURS_ALCOOL.
    // Écriture attendue : suppression OPERATIONS_LIGNES.
    // Écriture attendue : suppression OPERATIONS_ENTETES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
  });

  test("Valider — règle Fen_Operation_Vente/RAD_VALIDE/R1 : PAS FeuxTricolores.Controle_Feux(Vrai, Faux)", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Fen_Operation_Vente/RAD_VALIDE/R2 : Dialogue(\"Confirmez-vous la validation de l'opération ?\") = 2", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous la validation de l'opération ?", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Fen_Operation_Vente/RAD_VALIDE/R3 : PAS (nIDOPERATIONS_ENTETES = 0) ET PAS Supprime_Operation(nIDOPERATIONS_ENTETES, Vrai)", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCLIENTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    // IDTYPE_SORTIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDTYPE_REGIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Gestion_Operations/Supprime_Operation/R1 : (bSilencieux _OU_ Gestion_Niveau_Securite.Demande_Autorisation(3, \"Suppression d'une opération\")) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, nIDOPERATIONS_ENTETES) ET Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) ET ((OPERATIONS_ENTETES.IDTYPE_OPERATION DANS (nOperation_Distillation, nOperation_Repasse)) = Faux _OU_ bSilencieux _OU_ ouinon(non, \"Les opérations de distillation et de repasse modifient les compteurs alcooliques.\", \"Leur suppression entraine un decalage entre l'index du compteur et le volume d'alcool produit.\", \"Vous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.\", \"Confirmez-vous la suppression ?\")) ET (bSilencieux _OU_ ouinon(non, \"Confirmez-vous la suppression complète de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" ?\", \"L'intégralité de l'opération sera supprimée.\") = Oui) ET (bSilencieux _OU_ ouinon(non, \"La suppression de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" est irréversible et supprimera l'intégralité de l'opération.\", \"Confirmez-vous la suppression complète de l'opération N° \" + OPERATIONS_ENTETES.NUM_OPERATION + \" ?\")) ET PAS (bRetour)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SaiDateHEURE").isVisible()) await ecran.getByTestId("SaiDateHEURE").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_LIBELLE_OPERATION").isVisible()) await ecran.getByTestId("Sai_LIBELLE_OPERATION").fill("Essai");
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCLIENTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").isVisible()) await ecran.getByTestId("NUM_DOC_ACCOMPAGNEMENT").fill("1");
    // IDTYPE_SORTIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDTYPE_REGIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Impression").isVisible()) await ecran.getByTestId("Int_Impression").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("IMMATRICULATION").isVisible()) await ecran.getByTestId("IMMATRICULATION").fill("Essai");
    // PARCOURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_PLOMB").isVisible()) await ecran.getByTestId("NUM_PLOMB").fill("1");
    if (await ecran.getByTestId("DELAI_HEURES").isVisible()) await ecran.getByTestId("DELAI_HEURES").fill("12:00");
    if (await ecran.getByTestId("DELAI_JOURS").isVisible()) await ecran.getByTestId("DELAI_JOURS").fill("1");
    if (await ecran.getByTestId("HEURE_DEPART").isVisible()) await ecran.getByTestId("HEURE_DEPART").fill("12:00");
    if (await ecran.getByTestId("POINT_SORTIE_CEE").isVisible()) await ecran.getByTestId("POINT_SORTIE_CEE").fill("Essai");
    if (await ecran.getByTestId("TRANSPORT_COMMENTAIRE").isVisible()) await ecran.getByTestId("TRANSPORT_COMMENTAIRE").fill("Essai");
    if (await ecran.getByTestId("NUM_FACTURE").isVisible()) await ecran.getByTestId("NUM_FACTURE").fill("1");
    if (await ecran.getByTestId("DCADATE").isVisible()) await ecran.getByTestId("DCADATE").fill("2026-01-01");
    if (await ecran.getByTestId("DCANOOR").isVisible()) await ecran.getByTestId("DCANOOR").fill("Essai");
    if (await ecran.getByTestId("SaiDATE_DEBUT").isVisible()) await ecran.getByTestId("SaiDATE_DEBUT").fill("2026-01-01");
    // IDDESTINATAIRE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Suppression d'opération [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Valider — règle Gestion_Stocks/Recalcule_Stocks/R3 : HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Suppression des lignes de stocks échouées, opération abandonnée [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  // Btn_Regie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Régie — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Regie").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : ouinon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    // Btn_Retour est sur le plan 2 de la fenêtre d'origine : Btn_Regie l'affiche d'abord.
    await ecran.getByTestId("Btn_Regie").first().click();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Retour").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dématérialisation — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    // Btn_dematerialisation est sur le plan 2 de la fenêtre d'origine : Btn_Regie l'affiche d'abord.
    await ecran.getByTestId("Btn_Regie").first().click();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_dematerialisation").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/operation-de-vente");
    const ecran = page.locator("[data-ecran=\"Fen_Operation_Vente\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDOPERATIONS_LIGNES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
