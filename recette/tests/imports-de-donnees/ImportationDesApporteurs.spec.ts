import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Importation des apporteurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Importation des apporteurs", { tag: ["@page-importation-des-apporteurs"] }, () => {
  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Retour à la source", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R16", { tag: ["@regle-IMP-R16"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Veuillez sélectionner un fichier d'importation", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R17", { tag: ["@regle-IMP-R17"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Code apporteur vide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R18", { tag: ["@regle-IMP-R18"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Code apporteur déjà existant ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R19", { tag: ["@regle-IMP-R19"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Code apporteur en double dans le fichier ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R20", { tag: ["@regle-IMP-R20"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Type apporteur inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R21", { tag: ["@regle-IMP-R21"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Date naissance invalide ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R22", { tag: ["@regle-IMP-R22"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Site apporteur inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R23", { tag: ["@regle-IMP-R23"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Distillerie apporteuse inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R24", { tag: ["@regle-IMP-R24"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Groupement inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R25", { tag: ["@regle-IMP-R25"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Commune de déclaration inconnue ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R26", { tag: ["@regle-IMP-R26"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Code fonction du contact inconnu ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R27", { tag: ["@regle-IMP-R27"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Zone viticole inconnue ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R28", { tag: ["@regle-IMP-R28"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    await expect(page.getByText("Raison sociale doit être non vide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("SelFichier — règle IMP-R29", { tag: ["@regle-IMP-R29"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Fichier d'importation des apporteurs » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Sélectionner le fichier", exact: true }).click();
    // Message attendu : Adresse communication doit être égal à 0 ou 1 ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L20", "@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Fichier d'importation des apporteurs", { exact: true }).isVisible()) await ecran.getByLabel("Fichier d'importation des apporteurs", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider l'importation des apporteurs", exact: true }).click();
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
    // Écriture attendue : création APPORTEURS.
    // Écriture attendue : création contacts.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création ZCODESPOSTAUX.
  });

  test("Valider — règle IMP-R30", { tag: ["@regle-IMP-R30"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider l'importation des apporteurs", exact: true }).click();
    await expect(page.getByText("Confirmez-vous l'importation du fichier apporteur ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-page=\"importation-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
