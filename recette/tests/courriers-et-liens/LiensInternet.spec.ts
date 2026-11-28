import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_lien_internet (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L9 — Courriers et liens] FEN_lien_internet (« Liens internet »)", () => {
  test("IMG_BTN — cas nominal", async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("IMG_BTN").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Liens internet : — cas nominal", async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_adresse").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Liens internet : — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Liens").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_LIEN_INTERNET\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Liens internet : — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Liens").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Liens internet : — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Liens").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Liens internet : — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liens-internet");
    const ecran = page.locator("[data-ecran=\"FEN_lien_internet\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Liens").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
