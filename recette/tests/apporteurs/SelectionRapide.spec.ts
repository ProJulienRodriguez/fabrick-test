import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Sélection rapide %1 » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
// Chaque « Sélection … » clique sur son propre bouton (corrigé le 30/11 : la traduction avait recopié
// « Sélection sur apporteurs » dans les quatre scénarios).
test.describe("Apporteurs › Sélection rapide %1", { tag: ["@page-selection-rapide"] }, () => {
  test("Sélection sur apporteurs — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Sélection sur apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
  });

  test("Sélection historique parts sociales — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Sélection historique parts sociales", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-de-l-historique-des-parts\"]").first()).toBeVisible();
  });

  test("Sélection apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Sélection apports", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apports\"]").first()).toBeVisible();
  });

  test("Sélection RIB — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Sélection RIB", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-rib-iban\"]").first()).toBeVisible();
  });

  test("Simulation — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Lancer la simulation", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider la sélection", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
  });

  test("Valider — règle APP2-R11", { tag: ["@regle-APP2-R11"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    // Sans ensemble utilisé, la sélection prend tous les apporteurs ; inversée, elle est vide
    // (Appliquer_Ensembles, docs/origine/fen_sr_apporteurs.md).
    await ecran.getByRole("checkbox", { name: "Inverser la sélection", exact: true }).check();
    await ecran.getByRole("button", { name: "Valider la sélection", exact: true }).click();
    await expect(page.getByText("Aucun enregistrement ne correspond à cette sélection.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide");
    const ecran = page.locator("[data-page=\"selection-rapide\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
