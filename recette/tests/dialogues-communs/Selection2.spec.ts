import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Selection 2 » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Selection 2", { tag: ["@page-selection-2"] }, () => {
  test("BTN_SELFichier — cas nominal", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_SELFichier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Sélection sur exploitations — cas nominal", { tag: ["@attend-L0", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_bouton").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
  });

  test("Annuler — cas nominal (2)", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal (2)", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Valider1").click();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
  });

  test("l'objet et le corps de l'E-Mail — cas nominal", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/selection-2");
    const ecran = page.locator("[data-page=\"selection-2\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_boutonObjetCorpsEmail").click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
