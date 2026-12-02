import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des contacts » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des contacts", { tag: ["@page-importation-des-contacts"] }, () => {
  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Retour à la source", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R1", { tag: ["@regle-IMP-R1"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des contacts » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner un fichier d'importation", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R2", { tag: ["@regle-IMP-R2"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des contacts » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Code apporteur vide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R3", { tag: ["@regle-IMP-R3"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des contacts » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Code apporteur inexistant ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R4", { tag: ["@regle-IMP-R4"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des contacts » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Code fonction du contact inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R5", { tag: ["@regle-IMP-R5"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des contacts » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Invitation AG doit être égal à 0 ou 1 ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L5", "@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Fichier d'importation des contacts", { exact: true }).isVisible()) await ecran.getByLabel("Fichier d'importation des contacts", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'importation des contacts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création CONTACTS.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création ZCODESPOSTAUX.
  });

  test("Valider — règle IMP-R6", { tag: ["@regle-IMP-R6"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'importation des contacts", exact: true }).click();
    await expect(page.getByText("Confirmez-vous l'importation du fichier contact ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-contacts");
    const ecran = page.locator("[data-page=\"importation-des-contacts\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
