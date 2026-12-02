import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche type d'apport » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Produits › Fiche type d'apport", { tag: ["@page-liste-des-types-d-apport-fiche"] }, () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ajouter — règle PRO-R37", { tag: ["@attend-L20", "@regle-PRO-R37"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle PRO-R38", { tag: ["@attend-L20", "@regle-PRO-R38"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Importer — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importer", exact: true }).click();
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-types-d-apport");
    await page.locator("[data-page=\"liste-des-types-d-apport\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-types-d-apport-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Type vin, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
