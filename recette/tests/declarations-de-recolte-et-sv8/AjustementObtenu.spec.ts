import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Ajustement obtenu » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations de récolte et SV8 › Ajustement obtenu", { tag: ["@page-ajustement-obtenu"] }, () => {
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
  });

  test.fixme("Valider — règle DEC-R64", { tag: ["@regle-DEC-R64"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test.fixme("Détail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R23", { tag: ["@depend-appelant", "@regle-COM-R23"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("Il faut sélectionner un apporteur qui apure", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R24", { tag: ["@depend-appelant", "@regle-COM-R24"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("Il faut sélectionner un apporteur qui n'apure pas", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R25", { tag: ["@depend-appelant", "@regle-COM-R25"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("L'apporteur receveur est le même que l'apporteur donneur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R26", { tag: ["@depend-appelant", "@regle-COM-R26"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    // Message attendu : … : Valeur à transférer supérieure à l'affectable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R27", { tag: ["@depend-appelant", "@regle-COM-R27"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    // Message attendu : … : Valeur à transférer supérieure à l'attribuable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R28", { tag: ["@depend-appelant", "@regle-COM-R28"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("L'alcool obtenu serait supérieur à l'alcool puissance !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R29", { tag: ["@depend-appelant", "@regle-COM-R29"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("L'apporteur qui apure n'apurerait plus !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R30", { tag: ["@depend-appelant", "@regle-COM-R30"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("L'apporteur pourra apurer !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R31", { tag: ["@depend-appelant", "@regle-COM-R31"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("L'apporteur n'apurera pas !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Détail — règle COM-R32", { tag: ["@depend-appelant", "@regle-COM-R32"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.getByText("Aucune valeur n'a été saisie!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-page=\"ajustement-obtenu\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
