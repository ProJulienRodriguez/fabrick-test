import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche Sous Entrepositaire » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Nomenclatures douanières › Fiche Sous Entrepositaire", { tag: ["@page-liste-des-sous-entrepositaires-fiche"] }, () => {
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // d'ouverture, puis retirer `fixme`.
  test.fixme("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
