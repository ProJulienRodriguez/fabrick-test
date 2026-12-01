import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche contact » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Fiche contact", { tag: ["@page-liste-des-contacts-fiche"] }, () => {
  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Création d'un contact", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-contacts-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
