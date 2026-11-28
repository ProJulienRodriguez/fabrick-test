import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_VIREMENTS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L8 — Facturation et règlements] Fiche_VIREMENTS (« Fiche virement »)", () => {
  test("Sel — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Sel").click();
    await expect(page.locator("[data-ecran=\"Table_CCCAVET4\"]")).toBeVisible();
  });

  test("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélection sur factures — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Sélection sur factures — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Sélection sur factures — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Sélection sur factures — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-ecran=\"Table_VIREMENTS\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_VIREMENTS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPREFACTURES_ENTETES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
