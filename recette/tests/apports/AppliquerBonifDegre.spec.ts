import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Appliquer la bonification de degré » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Appliquer la bonification de degré", { tag: ["@page-appliquer-bonif-degre"] }, () => {
  test("Valider — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré maximum", { exact: true }).isVisible()) await ecran.getByLabel("Degré maximum", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré minimum", { exact: true }).isVisible()) await ecran.getByLabel("Degré minimum", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider les bonifications", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : création HISTO_BONIFICATION.
    // Écriture attendue : modification HISTO_BONIFICATION.
  });

  test("Valider — règle COM-R42", { tag: ["@depend-appelant", "@regle-COM-R42"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider les bonifications", exact: true }).click();
    await expect(page.getByText("Aucune bonification à appliquer", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R43", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R43"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider les bonifications", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle COM-R44", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R44"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider les bonifications", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle APP-R51", { tag: ["@regle-APP-R51"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Il faut saisir un degré minimum", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R52", { tag: ["@regle-APP-R52"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Il faut saisir un degré maximum", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle APP-R53", { tag: ["@regle-APP-R53"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré maximum", { exact: true }).isVisible()) await ecran.getByLabel("Degré maximum", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré minimum", { exact: true }).isVisible()) await ecran.getByLabel("Degré minimum", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : ….m_CODE_APPORTEUR] - ….m_RAISON_SOCIALE] Alc. P. Bonifié inférieur au seuil de contrôle.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R54", { tag: ["@regle-APP-R54"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré maximum", { exact: true }).isVisible()) await ecran.getByLabel("Degré maximum", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré minimum", { exact: true }).isVisible()) await ecran.getByLabel("Degré minimum", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : ….m_CODE_APPORTEUR] - ….m_RAISON_SOCIALE] Alc. P. Bonifié supérieur au seuil de contrôle.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R55", { tag: ["@regle-APP-R55"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré maximum", { exact: true }).isVisible()) await ecran.getByLabel("Degré maximum", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré minimum", { exact: true }).isVisible()) await ecran.getByLabel("Degré minimum", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : ….m_CODE_APPORTEUR] - ….m_RAISON_SOCIALE]: il y a des apports répartis, vous devrez procéder à une répartition.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle APP-R56", { tag: ["@regle-APP-R56"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucune bonification saisie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-page=\"appliquer-bonif-degre\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
