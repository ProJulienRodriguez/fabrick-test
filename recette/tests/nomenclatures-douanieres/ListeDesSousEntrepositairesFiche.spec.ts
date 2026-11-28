import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_SOUS_ENTREPOSITAIRES (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L6 — Nomenclatures douanières] Fiche_SOUS_ENTREPOSITAIRES (« Fiche Sous Entrepositaire »)", () => {
  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Fiche_SOUS_ENTREPOSITAIRES s'ouvre en dialogue depuis un autre dialogue : l'atteindre par son chemin
  // d'ouverture, puis retirer `fixme`.
  test.fixme("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sous-entrepositaires-fiche");
    const ecran = page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
