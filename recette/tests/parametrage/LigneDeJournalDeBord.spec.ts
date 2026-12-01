import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Ligne de journal de bord » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Ligne de journal de bord", { tag: ["@page-ligne-de-journal-de-bord"] }, () => {
  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-page=\"ligne-de-journal-de-bord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("N° d'action", { exact: true }).isVisible()) await ecran.getByLabel("N° d'action", { exact: true }).fill("1");
    if (await ecran.getByLabel("Utilisateur", { exact: true }).isVisible()) await ecran.getByLabel("Utilisateur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poste", { exact: true }).isVisible()) await ecran.getByLabel("Poste", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° version", { exact: true }).isVisible()) await ecran.getByLabel("N° version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date sur le poste", { exact: true }).isVisible()) await ecran.getByLabel("Date sur le poste", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Date sur le serveur", { exact: true }).isVisible()) await ecran.getByLabel("Date sur le serveur", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Action", { exact: true }).isVisible()) await ecran.getByLabel("Action", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Étape", { exact: true }).isVisible()) await ecran.getByLabel("Étape", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Divers 1", { exact: true }).isVisible()) await ecran.getByLabel("Divers 1", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Divers 2", { exact: true }).isVisible()) await ecran.getByLabel("Divers 2", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Chemin associé", { exact: true }).isVisible()) await ecran.getByLabel("Chemin associé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Commentaire", { exact: true }).isVisible()) await ecran.getByLabel("Commentaire", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification JOURNAL_DE_BORD.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
  });

  test("Valider — règle PAR-R7", { tag: ["@regle-PAR-R7"] }, async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-page=\"ligne-de-journal-de-bord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("N° d'action", { exact: true }).isVisible()) await ecran.getByLabel("N° d'action", { exact: true }).fill("1");
    if (await ecran.getByLabel("Utilisateur", { exact: true }).isVisible()) await ecran.getByLabel("Utilisateur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poste", { exact: true }).isVisible()) await ecran.getByLabel("Poste", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° version", { exact: true }).isVisible()) await ecran.getByLabel("N° version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date sur le poste", { exact: true }).isVisible()) await ecran.getByLabel("Date sur le poste", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Date sur le serveur", { exact: true }).isVisible()) await ecran.getByLabel("Date sur le serveur", { exact: true }).fill("2026-01-01T12:00:00");
    // « Action » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Étape", { exact: true }).isVisible()) await ecran.getByLabel("Étape", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Divers 1", { exact: true }).isVisible()) await ecran.getByLabel("Divers 1", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Divers 2", { exact: true }).isVisible()) await ecran.getByLabel("Divers 2", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Chemin associé", { exact: true }).isVisible()) await ecran.getByLabel("Chemin associé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Commentaire", { exact: true }).isVisible()) await ecran.getByLabel("Commentaire", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("Action obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R278", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R278"] }, async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-page=\"ligne-de-journal-de-bord\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Action", { exact: true }).isVisible()) await ecran.getByLabel("Action", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // Message attendu : SQLInterface Source de données … ouverte en lecture seule ! Modification d'enregistrement annulée !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/ligne-de-journal-de-bord");
    const ecran = page.locator("[data-page=\"ligne-de-journal-de-bord\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
