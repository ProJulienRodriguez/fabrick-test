import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Sélection rapide %1 » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Sélection rapide %1", { tag: ["@page-selection-rapide-2"] }, () => {
  test("Sélection apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
  });

  test("Sélection site d'apport — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-sites-apporteurs\"]").first()).toBeVisible();
  });

  test("Sélection Distillerie de l'apporteur — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-sites-apporteurs\"]").first()).toBeVisible();
  });

  test("Simulation — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Lancer la simulation", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la sélection", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
  });

  test("Valider — règle APP-R57", { tag: ["@regle-APP-R57"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la sélection", exact: true }).click();
    await expect(page.getByText("Aucun enregistrement ne correspond à cette sélection.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/selection-rapide-2");
    const ecran = page.locator("[data-page=\"selection-rapide-2\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
