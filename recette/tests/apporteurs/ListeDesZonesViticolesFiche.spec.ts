import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche zone viticole » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Fiche zone viticole", { tag: ["@page-liste-des-zones-viticoles-fiche"] }, () => {
  test("Ajouter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter un produit", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    // Complété : ouverte en création, la table des produits SV8 est vide et Supprimer_Selection ne fait rien sans
    // ligne choisie (TableSelect < 1) ; une ligne est d'abord ajoutée (Ajouter_Selection).
    await ecran.getByRole("button", { name: "Ajouter un produit", exact: true }).click();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le produit", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle APP2-R37", { tag: ["@regle-APP2-R37"] }, async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    // Complété : ouverte en création, la table des produits SV8 est vide et Supprimer_Selection ne pose la question
    // [APP2-R37] qu'avec une ligne choisie (TableSelect >= 1) ; une ligne est d'abord ajoutée (Ajouter_Selection).
    await ecran.getByRole("button", { name: "Ajouter un produit", exact: true }).click();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le produit", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-page=\"liste-des-zones-viticoles\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-zones-viticoles-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Produit SV8, ligne 1", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
