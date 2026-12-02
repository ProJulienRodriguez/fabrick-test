import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Répartition Cave-groupement » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Répartition Cave-groupement", { tag: ["@page-repartition-cave-groupement"] }, () => {
  test("Aucun — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — règle APP-R39", { tag: ["@regle-APP-R39"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type d'apport » laissé vide : la règle doit se déclencher.
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    await expect(page.getByText("Type d'apport non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Aucun — règle APP-R40", { tag: ["@regle-APP-R40"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    await expect(page.getByText("Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Aucun — règle APP-R41", { tag: ["@regle-APP-R41"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    // Message attendu : Site : '…' Groupement/Cave : '… transporteur non affecté.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle APP-R42", { tag: ["@regle-APP-R42"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    // Message attendu : Site : '…' Groupement/Cave : '…' inclue des apports ayant déjà généré des tickets répartis et facturés. … Ces répartitions seront annulées.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle APP-R43", { tag: ["@regle-APP-R43"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    // Message attendu : Site : '…' Groupement/Cave : '…' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — règle APP-R44", { tag: ["@regle-APP-R44"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    await expect(page.getByText("Présence de tickets sans alcool puissance dans la répartition.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Aucun — règle APP-R45", { tag: ["@regle-APP-R45"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Aucun", exact: true }).click();
    await expect(page.getByText("Aucun Groupement/Cave n'a été sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tous", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Type d'apport » : choisir une valeur dans la liste.
    // « Transporteur » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : création APPORTS.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
  });

  test("Valider — règle APP-R46", { tag: ["@regle-APP-R46"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle APP-R47", { tag: ["@regle-APP-R47"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await expect(page.getByText("Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle APP-R48", { tag: ["@regle-APP-R48"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle APP-R49", { tag: ["@regle-APP-R49"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type d'apport » : choisir une valeur dans la liste.
    // « Transporteur » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("Répartition Cave/Groupement Opération annulée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la répartition", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/repartition-cave-groupement");
    const ecran = page.locator("[data-page=\"repartition-cave-groupement\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
