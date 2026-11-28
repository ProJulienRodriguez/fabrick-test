import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_ZONE_VITICOLE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L5 — Apporteurs] Fiche_ZONE_VITICOLE (« Fiche zone viticole »)", () => {
  test("Ajouter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    await page.getByTestId("BTN_Oui").click();
    // Dialogue attendu : OuiNon (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fiche_ZONE_VITICOLE/Supprimer_Selection/R1 : OuiNon(\"Supprimer ce enregistrement ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-zones-viticoles");
    await page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_ZONE_VITICOLE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSV8_PRODUIT").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
