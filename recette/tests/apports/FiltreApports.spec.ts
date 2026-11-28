import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENPopup_FiltreApports (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] FENPopup_FiltreApports (« FENPopup_FiltreApports »)", () => {
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("R.A.Z. — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnRAZFiltre").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("BTN_Selection — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORT_TYPE\"]")).toBeVisible();
  });

  // BTN_ImportListe est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("Importer depuis la liste — cas nominal", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ImportListe").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("BTN_Selection — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Selection").click();
    await expect(page.locator("[data-ecran=\"Table_APPORT_TYPE\"]")).toBeVisible();
  });

  // BTN_ImportListe est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  // FENPopup_FiltreApports reçoit monFiltreRecu (clFiltreRecapApports dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apports, puis Table_APPORTS › Autres filtres, puis retirer `fixme`.
  test.fixme("Importer depuis la liste — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/filtre-apports");
    const ecran = page.locator("[data-ecran=\"FENPopup_FiltreApports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ImportListe").click();
    await expect(ecran.first()).toBeVisible();
  });
});
