import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_RedactionEMail (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L9 — Courriers et liens] FEN_RedactionEMail (« Préparation d'un E-Mail »)", () => {
  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-ecran=\"FEN_RedactionEMail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Libelle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-ecran=\"FEN_RedactionEMail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Libelle").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_CorpsEmail").isVisible()) await ecran.getByTestId("SAI_CorpsEmail").fill("Essai");
    if (await ecran.getByTestId("SAI_Objet").isVisible()) await ecran.getByTestId("SAI_Objet").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Valider").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification EMAIL_EDITON.
    // Écriture attendue : création EMAIL_EDITON.
  });

  test("Masquer les mots-clé >> — cas nominal", async ({ page }) => {
    await page.goto("/#/preparation-d-un-e-mail");
    const ecran = page.locator("[data-ecran=\"FEN_RedactionEMail\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_Libelle").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Mots_cle").click();
    await expect(ecran.first()).toBeVisible();
  });
});
