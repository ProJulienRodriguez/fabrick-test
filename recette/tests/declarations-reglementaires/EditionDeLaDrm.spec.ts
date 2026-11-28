import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_DRM_Edition (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L3 — Déclarations réglementaires] FEN_DRM_Edition (« Edition de la DRM »)", () => {
  test("Actualiser (F5) — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Detaillee : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("Int_Masquer_Unite").isVisible()) await ecran.getByTestId("Int_Masquer_Unite").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Masquer").isVisible()) await ecran.getByTestId("Int_Masquer").check();
    // Combo_format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DU_DAA").isVisible()) await ecran.getByTestId("DU_DAA").fill("Essai");
    if (await ecran.getByTestId("au_DAA").isVisible()) await ecran.getByTestId("au_DAA").fill("Essai");
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Actualise").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification OPERATIONS_ENTETES.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression DRM_COMPTEURS_ALCOOL_MENSUEL.
    // Écriture attendue : création DRM_COMPTEURS_ALCOOL_MENSUEL.
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser (F5) — règle Cl_DRM_ENTETE/Controle_DRM/R1 : taille(:m_AAAAMM) <> 6", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Actualise").click();
    await expect(page.getByText("Année mois de DRM non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle Cl_DRM_ENTETE/Controle_DRM/R2 : :m_IDSITES_DISTILLERIES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Detaillee : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("Int_Masquer_Unite").isVisible()) await ecran.getByTestId("Int_Masquer_Unite").check();
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Masquer").isVisible()) await ecran.getByTestId("Int_Masquer").check();
    // Combo_format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DU_DAA").isVisible()) await ecran.getByTestId("DU_DAA").fill("Essai");
    if (await ecran.getByTestId("au_DAA").isVisible()) await ecran.getByTestId("au_DAA").fill("Essai");
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    await ecran.getByTestId("Btn_Actualise").click();
    await expect(page.getByText("Site de distillerie non saisi", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle Cl_DRM_ENTETE/Controle_DRM/R3 : PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Detaillee : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("Int_Masquer_Unite").isVisible()) await ecran.getByTestId("Int_Masquer_Unite").check();
    // IDSITES_DISTILLERIES laissé vide : la règle doit se déclencher.
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Masquer").isVisible()) await ecran.getByTestId("Int_Masquer").check();
    // Combo_format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DU_DAA").isVisible()) await ecran.getByTestId("DU_DAA").fill("Essai");
    if (await ecran.getByTestId("au_DAA").isVisible()) await ecran.getByTestId("au_DAA").fill("Essai");
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    await ecran.getByTestId("Btn_Actualise").click();
    await expect(page.getByText("Site de distillerie sans recette douane", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser (F5) — règle Cl_DRM_ENTETE/Controle_DRM/R4 : :m_DRM_DEPOSEE", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("IDSITES_DISTILLERIES").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("IDSITES_DISTILLERIES").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("Btn_Actualise").click();
    // Message calculé à l'origine : D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Editer — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_Mois : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Detaillee : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_TIMBRE").isVisible()) await ecran.getByTestId("NUM_TIMBRE").fill("1");
    if (await ecran.getByTestId("Int_Masquer_Unite").isVisible()) await ecran.getByTestId("Int_Masquer_Unite").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDSOUS_ENTREPOSITAIRES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("Int_Masquer").isVisible()) await ecran.getByTestId("Int_Masquer").check();
    // Combo_format : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DU_DAA").isVisible()) await ecran.getByTestId("DU_DAA").fill("Essai");
    if (await ecran.getByTestId("au_DAA").isVisible()) await ecran.getByTestId("au_DAA").fill("Essai");
    if (await ecran.getByTestId("SaiAnnee").isVisible()) await ecran.getByTestId("SaiAnnee").fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification OPERATIONS_ENTETES.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression DRM_COMPTEURS_ALCOOL_MENSUEL.
    // Écriture attendue : création DRM_COMPTEURS_ALCOOL_MENSUEL.
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/edition-de-la-drm");
    const ecran = page.locator("[data-ecran=\"FEN_DRM_Edition\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDPRODUITS_DOUANES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
