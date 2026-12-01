import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Recalcul des stocks » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Stocks et cuverie › Recalcul des stocks", { tag: ["@page-recalcul-des-stocks"] }, () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider le recalcul", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
  });

  test("Valider — règle STO-R16", { tag: ["@regle-STO-R16"] }, async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    // « Un inventaire » laissé vide : la règle doit se déclencher.
    // « Inventaire de départ » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Valider le recalcul", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle STO-R17", { tag: ["@regle-STO-R17"] }, async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    // « Un inventaire » : choisir une valeur dans la liste.
    {
      const choix = ecran.getByLabel("Inventaire de départ", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Inventaire de départ", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Valider le recalcul", exact: true }).click();
    // Message attendu : Confirmez-vous le recalcul des stocks depuis : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/recalcul-des-stocks");
    const ecran = page.locator("[data-page=\"recalcul-des-stocks\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
