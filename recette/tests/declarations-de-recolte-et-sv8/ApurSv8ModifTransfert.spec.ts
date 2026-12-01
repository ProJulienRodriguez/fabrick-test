import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Modification des transferts » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations de récolte et SV8 › Modification des transferts", { tag: ["@page-apur-sv8-modif-transfert"] }, () => {
  test.fixme("Ajouter des apports — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle DEC-R55", { tag: ["@regle-DEC-R55"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle COM-R18", { tag: ["@depend-appelant", "@regle-COM-R18"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    await expect(page.getByText("Il n'y a pas d'apports affectable pour les transferts de ce site.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("Ajouter des apports — règle DEC-R56", { tag: ["@regle-DEC-R56"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter des apports", exact: true }).click();
    // Message attendu : Transfert "…:m_LIBELLE]" du …:m_DATE_MVT..PartieDate)] pas totalement affecté.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("Retirer les apports — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Retirer les apports", exact: true }).click();
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Retirer les apports — règle DEC-R57", { tag: ["@regle-DEC-R57"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Retirer les apports", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test.fixme("Détail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/apur-sv8-modif-transfert");
    const ecran = page.locator("[data-page=\"apur-sv8-modif-transfert\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
