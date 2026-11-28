import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FI_Selection (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L20 — Dialogues communs] FI_Selection (« FI_Selection »)", () => {
  test("BTN_SELFichier — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_SELFichier").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : BTN_Selection n'ouvre que Fen_Table, Fen_Table_SQL, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Sélection sur exploitations — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    // Ouvre Fen_Table à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre Fen_Table_SQL à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_bouton").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Valider").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
  });

  test("Annuler — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Valider1").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
  });

  test("l'objet et le corps de l'E-Mail — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-ecran=\"FI_Selection\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_boutonObjetCorpsEmail").click();
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
