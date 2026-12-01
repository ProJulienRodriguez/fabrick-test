import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Journal de bord » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Journal de bord", { tag: ["@page-journal-de-bord"] }, () => {
  test("Saisir une ligne dans le journal de bord — cas nominal", async ({ page }) => {
    await page.goto("/#/journal-de-bord");
    const ecran = page.locator("[data-page=\"journal-de-bord\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Saisir une ligne dans le journal de bord", exact: true }).click();
    await expect(page.locator("[data-page=\"ligne-de-journal-de-bord\"]").first()).toBeVisible();
  });
});
