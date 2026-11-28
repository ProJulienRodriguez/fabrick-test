import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_APPORT_TYPE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L14 — Produits] Fiche_APPORT_TYPE (« Fiche type d'apport »)", () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_Composition").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ajouter — règle Fiche_APPORT_TYPE/AjouterModifier_Selection/R1 : maSelection:Valeur_Combo(1) > 0 ET HLitRecherchePremier(PRODUITS, IDPRODUITS, nIdProduit) ET PAS (PRODUITS.TypeMLV ~= \"V\") ET PAS (ouinon(\"Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin\", \"Ajouter le produit sans type de vin?\") = oui)", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_Composition").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverComposition").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : ouinon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fiche_APPORT_TYPE/Supprimer_Selection/R1 : ouinon(\"Supprimer la ligne sélectionnée?\") <> oui", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverComposition").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Importer — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_CopierDepuisType").click();
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-ecran=\"Table_APPORT_TYPE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_APPORT_TYPE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDTYPEVIN").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
