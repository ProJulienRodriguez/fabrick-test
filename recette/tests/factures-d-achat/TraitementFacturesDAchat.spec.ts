import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Traitement factures d'achat » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Factures d'achat › Traitement factures d'achat", { tag: ["@page-traitement-factures-d-achat"] }, () => {
  test("Visualiser (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Visualiser (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser (F5) — règle COM-R178", { tag: ["@depend-appelant", "@regle-COM-R178"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Visualiser (F5)", exact: true }).click();
    await expect(page.getByText("405 Requête refusée par Bee-Fact", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser (F5) — règle COM-R179", { tag: ["@depend-appelant", "@regle-COM-R179"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Visualiser (F5)", exact: true }).click();
    await expect(page.getByText("429 Dépassement du nombre de requêtes envoyées par minute", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Importer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
  });

  test("Importer — règle FAC-R7", { tag: ["@attend-L0", "@regle-FAC-R7"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Complété : aucune facture sélectionnée (Importer.Clic l. 2, Table_Facture_Achat.Select() < 0) : la ligne
    // sélectionnée d'office (fin d'initialisation) puis cliquée est décochée.
    if (await ligne.isVisible()) await ligne.getByRole("checkbox").uncheck();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner une facture à importer.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Importer — règle FAC-R8", { tag: ["@attend-L0", "@regle-FAC-R8"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Complété : plus d'une facture sélectionnée (Importer.Clic l. 6, SelectOccurrence() > 1) : le clic d'une
    // deuxième ligne l'ajoute à la sélection (Table_Facture_Achat, sélection d'une ligne l. 610-612, TableSelectPlus).
    const deuxieme = ecran.locator("tbody tr").nth(1);
    if (await deuxieme.isVisible()) await deuxieme.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    await expect(page.getByText("Vous ne pouvez importer qu'une facture à la fois. Veuillez modifier votre sélection.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Importer — règle COM-R180", { tag: ["@depend-appelant", "@regle-COM-R180"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Importer — règle COM-R153", { tag: ["@depend-appelant", "@regle-COM-R153"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R154", { tag: ["@depend-appelant", "@regle-COM-R154"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R155", { tag: ["@depend-appelant", "@regle-COM-R155"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R156", { tag: ["@depend-appelant", "@regle-COM-R156"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R157", { tag: ["@depend-appelant", "@regle-COM-R157"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R158", { tag: ["@depend-appelant", "@regle-COM-R158"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R159", { tag: ["@depend-appelant", "@regle-COM-R159"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R160", { tag: ["@depend-appelant", "@regle-COM-R160"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R161", { tag: ["@depend-appelant", "@regle-COM-R161"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importer — règle COM-R162", { tag: ["@depend-appelant", "@regle-COM-R162"] }, async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bannettes à traiter — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Bannettes à traiter", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/traitement-factures-d-achat");
    const ecran = page.locator("[data-page=\"traitement-factures-d-achat\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
