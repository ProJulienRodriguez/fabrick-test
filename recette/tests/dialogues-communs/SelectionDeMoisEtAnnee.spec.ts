import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Sélection de Mois et Année » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Sélection de Mois et Année", { tag: ["@page-selection-de-mois-et-annee"] }, () => {
  test("Sortir (Echap) — cas nominal", { tag: ["@attend-declarations-reglementaires", "@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-page=\"validation-du-depot-de-la-drm\"]").getByRole("link", { name: "Calendrier", exact: true }).click();
    const ecran = page.locator("[data-page=\"selection-de-mois-et-annee\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@attend-declarations-reglementaires", "@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-page=\"validation-du-depot-de-la-drm\"]").getByRole("link", { name: "Calendrier", exact: true }).click();
    const ecran = page.locator("[data-page=\"selection-de-mois-et-annee\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — règle DIA-R2", { tag: ["@attend-declarations-reglementaires", "@attend-L3", "@regle-DIA-R2"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-page=\"validation-du-depot-de-la-drm\"]").getByRole("link", { name: "Calendrier", exact: true }).click();
    const ecran = page.locator("[data-page=\"selection-de-mois-et-annee\"]");
    await expect(ecran.first()).toBeVisible();
    // « Mois » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Année", { exact: true }).isVisible()) await ecran.getByLabel("Année", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider (Entrée) — règle DIA-R3", { tag: ["@attend-declarations-reglementaires", "@attend-L3", "@regle-DIA-R3"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    await page.locator("[data-page=\"validation-du-depot-de-la-drm\"]").getByRole("link", { name: "Calendrier", exact: true }).click();
    const ecran = page.locator("[data-page=\"selection-de-mois-et-annee\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Mois", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Mois", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Année » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Valider (Entrée)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
