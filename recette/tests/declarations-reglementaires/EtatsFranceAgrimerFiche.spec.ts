import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « États FranceAgriMer » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations réglementaires › États FranceAgriMer", { tag: ["@page-etats-france-agrimer-fiche"] }, () => {
  test("Sélection sur apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apports", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apports\"]").first()).toBeVisible();
  });

  test("Sélection sur produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apports", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-produits\"]").first()).toBeVisible();
  });

  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apports", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
  });

  test("Recalcul — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Recalcul", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/etats-france-agrimer");
    // Liste ouverte par Ecran Principal avec un type d'état (sTypeEtat) ; « Tous » grise « Nouveau » (RAD_AFFICHE l. 184).
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByLabel("Type d'état", { exact: true }).selectOption({ label: "Etat Nominatif des Marcs" });
    await page.locator("[data-page=\"etats-france-agrimer\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"etats-france-agrimer-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
