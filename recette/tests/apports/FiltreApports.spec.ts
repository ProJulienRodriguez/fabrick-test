import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « FENPopup_FiltreApports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › FENPopup_FiltreApports", { tag: ["@page-filtre-apports"] }, () => {
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider le filtre", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("R.A.Z. — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Réinitialiser le filtre (R.A.Z.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Sélection sur les types d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur les types d'apport", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-types-d-apport\"]").first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Importer depuis la liste — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer depuis la liste", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Sélection sur les types d'apport — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur les types d'apport", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-types-d-apport\"]").first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  test.fixme("Importer depuis la liste — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-page=\"filtre-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant produit" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Importer depuis la liste", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
