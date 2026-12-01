import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Complements saisie » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Dialogues communs › Complements saisie", { tag: ["@page-complements-saisie"] }, () => {
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Compléments : — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/complements-saisie");
    const ecran = page.locator("[data-page=\"complements-saisie\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Compléments :", exact: true }).click();
    await expect(page.locator("[data-page=\"complements\"]").first()).toBeVisible();
  });
});
