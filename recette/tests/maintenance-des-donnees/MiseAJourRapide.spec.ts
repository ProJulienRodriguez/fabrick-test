import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_MAJ (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L17 — Maintenance des données] Fen_MAJ (« Mise à jour rapide »)", () => {
  // Sans objet : BTN_Selection n'ouvre que Fen_Table, Fen_Table_SQL, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Sélection sur %1 — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_MAJ\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Selection").click();
    // Ouvre Fen_Table à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre Fen_Table_SQL à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_MAJ\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_MAJ\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_ValTexte").isVisible()) await ecran.getByTestId("Sai_ValTexte").fill("Essai");
    // Cmb_Val : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Champ_Complementaire : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Sel").isVisible()) await ecran.getByTestId("Int_Sel").check();
    if (await ecran.getByTestId("Sai_ValDate").isVisible()) await ecran.getByTestId("Sai_ValDate").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_ValNum").isVisible()) await ecran.getByTestId("Sai_ValNum").fill("1");
    if (await ecran.getByTestId("Int_Val").isVisible()) await ecran.getByTestId("Int_Val").check();
    if (await ecran.getByTestId("Sai_ValHeure").isVisible()) await ecran.getByTestId("Sai_ValHeure").fill("12:00");
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Valider").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification sTableDestination.
    // Écriture attendue : modification sTable_Source.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_VALEURS.
  });

  test("Valider — cas nominal (2)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/mise-a-jour-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_MAJ\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_ValTexte").isVisible()) await ecran.getByTestId("Sai_ValTexte").fill("Essai");
    // Cmb_Val : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Champ_Complementaire : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Sel").isVisible()) await ecran.getByTestId("Int_Sel").check();
    if (await ecran.getByTestId("Sai_ValDate").isVisible()) await ecran.getByTestId("Sai_ValDate").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_ValNum").isVisible()) await ecran.getByTestId("Sai_ValNum").fill("1");
    if (await ecran.getByTestId("Int_Val").isVisible()) await ecran.getByTestId("Int_Val").check();
    if (await ecran.getByTestId("Sai_ValHeure").isVisible()) await ecran.getByTestId("Sai_ValHeure").fill("12:00");
    // Sel_Type : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Valider1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification sTableDestination.
    // Écriture attendue : modification sTable_Source.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_VALEURS.
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/mise-a-jour-rapide");
    const ecran = page.locator("[data-ecran=\"Fen_MAJ\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler1").click();
    await expect(ecran.first()).toBeHidden();
  });
});
