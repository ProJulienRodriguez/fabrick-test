import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_JournalDeBord (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fiche_JournalDeBord (« Ligne de journal de bord »)", () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-ecran=\"Fiche_JournalDeBord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("NumAction").isVisible()) await ecran.getByTestId("NumAction").fill("1");
    if (await ecran.getByTestId("Utilisateur").isVisible()) await ecran.getByTestId("Utilisateur").fill("Essai");
    if (await ecran.getByTestId("Poste").isVisible()) await ecran.getByTestId("Poste").fill("Essai");
    if (await ecran.getByTestId("Version").isVisible()) await ecran.getByTestId("Version").fill("Essai");
    if (await ecran.getByTestId("DateHeureLocale").isVisible()) await ecran.getByTestId("DateHeureLocale").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("DateHeureServeur").isVisible()) await ecran.getByTestId("DateHeureServeur").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("Libelle_Action").isVisible()) await ecran.getByTestId("Libelle_Action").fill("Essai");
    if (await ecran.getByTestId("Etape").isVisible()) await ecran.getByTestId("Etape").fill("Essai");
    if (await ecran.getByTestId("Divers_1").isVisible()) await ecran.getByTestId("Divers_1").fill("Essai");
    if (await ecran.getByTestId("Divers_2").isVisible()) await ecran.getByTestId("Divers_2").fill("Essai");
    if (await ecran.getByTestId("Chemin_associe").isVisible()) await ecran.getByTestId("Chemin_associe").fill("Essai");
    if (await ecran.getByTestId("Commentaire").isVisible()) await ecran.getByTestId("Commentaire").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Valider").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification JOURNAL_DE_BORD.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
  });

  test("Valider — règle Fiche_JournalDeBord/Valider/R1 : bCreation ET Libelle_Action = \"\"", async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-ecran=\"Fiche_JournalDeBord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("NumAction").isVisible()) await ecran.getByTestId("NumAction").fill("1");
    if (await ecran.getByTestId("Utilisateur").isVisible()) await ecran.getByTestId("Utilisateur").fill("Essai");
    if (await ecran.getByTestId("Poste").isVisible()) await ecran.getByTestId("Poste").fill("Essai");
    if (await ecran.getByTestId("Version").isVisible()) await ecran.getByTestId("Version").fill("Essai");
    if (await ecran.getByTestId("DateHeureLocale").isVisible()) await ecran.getByTestId("DateHeureLocale").fill("2026-01-01T12:00:00");
    if (await ecran.getByTestId("DateHeureServeur").isVisible()) await ecran.getByTestId("DateHeureServeur").fill("2026-01-01T12:00:00");
    // Libelle_Action laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Etape").isVisible()) await ecran.getByTestId("Etape").fill("Essai");
    if (await ecran.getByTestId("Divers_1").isVisible()) await ecran.getByTestId("Divers_1").fill("Essai");
    if (await ecran.getByTestId("Divers_2").isVisible()) await ecran.getByTestId("Divers_2").fill("Essai");
    if (await ecran.getByTestId("Chemin_associe").isVisible()) await ecran.getByTestId("Chemin_associe").fill("Essai");
    if (await ecran.getByTestId("Commentaire").isVisible()) await ecran.getByTestId("Commentaire").fill("Essai");
    await ecran.getByTestId("Btn_Valider").click();
    await expect(page.getByText("Action obligatoire", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle SQLInterface/HAJOUTE/R2 : :nModeSourceDeDonnees <> hModifieFichier", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-ecran=\"Fiche_JournalDeBord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Libelle_Action").isVisible()) await ecran.getByTestId("Libelle_Action").fill("Essai");
    await ecran.getByTestId("Btn_Valider").click();
    // Message calculé à l'origine : SQLInterface Source de données [:sAlias] ouverte en lecture seule ! Modification d'enregistrement annulée !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-ecran=\"Fiche_JournalDeBord\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });
});
