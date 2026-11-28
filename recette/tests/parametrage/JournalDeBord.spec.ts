import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_ListeJournalDeBord (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] FEN_ListeJournalDeBord (« Journal de bord »)", () => {
  test("Saisir une ligne dans le journal de bord — cas nominal", async ({ page }) => {
    await page.goto("/#/journal-de-bord");
    const ecran = page.locator("[data-ecran=\"FEN_ListeJournalDeBord\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ajouterLigne").click();
    await expect(page.locator("[data-ecran=\"Fiche_JournalDeBord\"]")).toBeVisible();
  });
});
