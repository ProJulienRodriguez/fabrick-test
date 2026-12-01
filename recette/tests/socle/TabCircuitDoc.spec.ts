import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Tab circuit doc » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Tab circuit doc", { tag: ["@page-tab-circuit-doc"] }, () => {
  test("Doc — cas nominal", { tag: ["@attend-gestion-documentaire", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Doc de l'étape", exact: false }).first().click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Doc — règle COM-R246", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@depend-appelant", "@regle-COM-R246"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Doc de l'étape", exact: false }).first().click();
    await expect(page.getByText("Document introuvable", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Doc — règle COM-R247", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@depend-appelant", "@regle-COM-R247"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Doc de l'étape", exact: false }).first().click();
    await expect(page.getByText("Impossible de récupérer le document", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Doc — règle COM-R248", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@depend-appelant", "@regle-COM-R248"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Doc de l'étape", exact: false }).first().click();
    // Message attendu : Impossible d'ouvrir le document info mémo : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau — cas nominal", { tag: ["@attend-gestion-documentaire", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : création GED_OBJET.
    // Écriture attendue : création GED_DOC.
    // Écriture attendue : modification GED_DOC.
  });

  test("Nouveau — règle SOC-R9", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@regle-SOC-R9"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Numéro d'enregistrement de la table : … invalide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Nouveau — règle SOC-R11", { tag: ["@regle-SOC-R11"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau", exact: true }).click();
    await expect(page.getByText("Impossible de créer l'objet", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau — règle COM-R249", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@depend-appelant", "@regle-COM-R249"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Aucun type de document n'a été associé à la table : …dans Agate.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Nouveau — règle COM-R250", { tag: ["@depend-appelant", "@regle-COM-R250"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau", exact: true }).click();
    await expect(page.getByText("Impossible de créer l'objet", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer — cas nominal", { tag: ["@attend-gestion-documentaire", "@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression GED_CIRCUIT.
    // Écriture attendue : création GED_CIRCUIT.
    // Écriture attendue : création GED_OBJET.
    // Écriture attendue : création GED_DOC.
    // Écriture attendue : modification GED_DOC.
    // Écriture attendue : modification GED_OBJET.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer — règle SOC-R12", { tag: ["@attend-gestion-documentaire", "@hors-perimetre", "@regle-SOC-R12"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Sans objet : MODIFIER n'ouvre que Circuit du document, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
  });

  test("Modifier... — règle COM-R251", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R251"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : Problèmes grave lors d'un déblocage d'enregistrement sur le fichier …, code erreur : …. Deuxième tentative.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier... — règle COM-R252", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R252"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-page=\"tab-circuit-doc\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier...", exact: true }).click();
    // Message attendu : Problèmes grave lors d'un déblocage d'enregistrement sur le fichier …, code erreur : …. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icônes.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
