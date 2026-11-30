import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche virement » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Facturation et règlements › Fiche virement", { tag: ["@page-liste-des-virements-fiche"] }, () => {
  test("Sel — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir le RIB de la ligne", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-rib-iban\"]").first()).toBeVisible();
  });

  test("OK — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélection sur factures — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur factures", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-prefactures\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Sélection sur factures — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur factures", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélection sur factures — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur factures", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Sélection sur factures — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur factures", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-virements");
    await page.locator("[data-page=\"liste-des-virements\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-virements-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
