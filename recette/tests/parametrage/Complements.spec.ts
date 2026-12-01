import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Compléments » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Compléments", { tag: ["@page-complements"] }, () => {
  test("Image — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir la table concernée » est le libellé d'une ligne d'exemple de la maquette ; l'application
    // nomme le bouton de chaque ligne « Choisir la valeur « … » » (première ligne : liste des valeurs).
    await ecran.getByRole("link", { name: /^Choisir la valeur/ }).first().click();
    await expect(page.locator("[data-page=\"choix-param\"]").first()).toBeVisible();
  });

  test("Vérifier l'orthographe — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle PAR-R1", { tag: ["@hors-perimetre", "@regle-PAR-R1"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message attendu : …….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle PAR-R2", { tag: ["@hors-perimetre", "@regle-PAR-R2"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle PAR-R3", { tag: ["@hors-perimetre", "@regle-PAR-R3"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle PAR-R4", { tag: ["@hors-perimetre", "@regle-PAR-R4"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Vérifier l'orthographe — règle PAR-R5", { tag: ["@hors-perimetre", "@regle-PAR-R5"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Vérifier l'orthographe", exact: true }).click();
    // Message attendu : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Couleur de la police » : choisir une valeur dans la liste.
    // « Taille de la police » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Texte", { exact: true }).isVisible()) await ecran.getByLabel("Texte", { exact: true }).fill("Essai");
    // « Police » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION.
  });

  test("OK — règle COM-R277", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R277"] }, async ({ page }) => {
    await page.goto("/#/complements");
    const ecran = page.locator("[data-page=\"complements\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(page.getByText("Nom du champ complémentaire obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });
});
