import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Détail des messages » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Détail des messages", { tag: ["@page-detail-des-messages"] }, () => {
  test("Déverrouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller", exact: true }).click();
    // Origine (Déverrouiller.Clic) : DeVerouiller(sCle) puis remplir_TableMessage(sCle, faux), sans OuiNon ;
    // [COM-R181] se vérifie sur les écrans appelants après la fermeture du détail (consigne de l'équipe).
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Déverrouiller — règle COM-R181", { tag: ["@depend-appelant", "@regle-COM-R181"] }, async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Verrouiller — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Verrouiller", exact: true }).click();
    // Origine (Verrouiller.Clic) : Verouiller(sCle) puis remplir_TableMessage(sCle, faux), sans OuiNon ;
    // [COM-R181] se vérifie sur les écrans appelants après la fermeture du détail (consigne de l'équipe).
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Verrouiller Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Verrouiller tous", exact: true }).click();
    // Origine (Verrouiller tous.Clic) : VerouillerTous() puis remplir_TableMessage(sCle, faux), sans OuiNon ;
    // [COM-R181] se vérifie sur les écrans appelants après la fermeture du détail (consigne de l'équipe).
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Déverrouiller tous — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller tous", exact: true }).click();
    // Origine (Déverouiller_tous.Clic) : Debloquer_TousFeuxRouge() puis remplir_TableMessage(sCle, faux), sans OuiNon ;
    // [COM-R181] se vérifie sur les écrans appelants après la fermeture du détail (consigne de l'équipe).
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/detail-des-messages");
    const ecran = page.locator("[data-page=\"detail-des-messages\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
