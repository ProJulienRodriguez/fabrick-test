import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENACHAT_Traitement_Facture (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L13 — Factures d'achat] FENACHAT_Traitement_Facture (« Traitement factures d'achat »)", () => {
  test("Visualiser (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Visu").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser (F5) — règle Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Visu").click();
    await expect(page.getByText("405 Requête refusée par Bee-Fact", { exact: false }).first()).toBeVisible();
  });

  test("Visualiser (F5) — règle Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Visu").click();
    await expect(page.getByText("429 Dépassement du nombre de requêtes envoyées par minute", { exact: false }).first()).toBeVisible();
  });

  test("Importer — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
  });

  test("Importer — règle FENACHAT_Traitement_Facture/Btn_Importer.Clic/R1 : Table_Facture_Achat.Select() < 0", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    await expect(page.getByText("Veuillez sélectionner une facture à importer.", { exact: false }).first()).toBeVisible();
  });

  test("Importer — règle FENACHAT_Traitement_Facture/Btn_Importer.Clic/R2 : Table_Facture_Achat.SelectOccurrence() > 1", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    await expect(page.getByText("Vous ne pouvez importer qu'une facture à la fois. Veuillez modifier votre sélection.", { exact: false }).first()).toBeVisible();
  });

  test("Importer — règle Gestion_BeeFact/GBEEFACT_IN_Genere_Token/R1 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R1 : Wlib10 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R2 : Wlib9 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R3 : Wlib8 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R4 : Wlib7 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R5 : Wlib6 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R6 : Wlib5 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R7 : Wlib4 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R8 : Wlib3 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R9 : Wlib2 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle Procedures_Internes/Zerreur/R10 : Wlib1 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Importer").click();
    // Message calculé à l'origine : [Wlib1].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bannettes à traiter — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_SEL_Bannette").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-ecran=\"FENACHAT_Traitement_Facture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOFAC").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("FERMER").click();
    await expect(ecran.first()).toBeHidden();
  });
});
