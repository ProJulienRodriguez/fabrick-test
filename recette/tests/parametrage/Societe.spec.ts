import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Société » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Société", { tag: ["@page-societe"] }, () => {
  test("Logo de la société : choisir une imageCX — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Logo de la société : choisir une imageCX", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter un logo", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Enlever le logo", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("E-mail : — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "CP et ville", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Paramétrage facturation électronique — cas nominal", { tag: ["@attend-L13"] }, async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Paramétrage facturation électronique", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-de-comptes\"]").first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Imprimer la fiche", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/societe");
    const ecran = page.locator("[data-page=\"societe\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
