import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Import_MultiVin (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L18 — Imports de données] Fen_Import_MultiVin (« Importation des données de MultiVin »)", () => {
  test("SelRepertoire — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SelRepertoire").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelRepertoire — règle Fen_Import_MultiVin/controles_champs/R1 : sRep_Import = \"\" _OU_ fRépertoireExiste(sRep_Import) = Faux", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    // Répertoire laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Cmb_Campagne").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Campagne").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("SelRepertoire").click();
    await expect(page.getByText("Veuillez sélectionner un répertoire d'importation", { exact: false }).first()).toBeVisible();
  });

  test("SelRepertoire — règle Fen_Import_MultiVin/controles_champs/R2 : PAS (sRep_Import = \"\" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET PAS MonFichierLu.bFichier_Existe", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    // Répertoire laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Cmb_Campagne").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Campagne").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("SelRepertoire").click();
    // Message calculé à l'origine : Le fichier : [MonFichierLu.sFichierTexte] est absent du répertoire : [sRep_Import].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelRepertoire — règle Fen_Import_MultiVin/controles_champs/R3 : PAS (sRep_Import = \"\" _OU_ fRépertoireExiste(sRep_Import) = Faux) ET MonFichierLu.bFichier_Existe ET HNbEnr(MonFichierLu.sTableHF) <> 0", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    // Répertoire laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByTestId("Cmb_Campagne").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("Cmb_Campagne").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("SelRepertoire").click();
    // Message calculé à l'origine : La table : [MonFichierLu.sTableHF] comporte déjà des enregistrements, les enregistrements du fichier déjà présents dans la table seront ignorés..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelRepertoire — règle Fen_Import_MultiVin/controles_champs/R4 : ListeSelect(Cmb_Campagne) < 1", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Répertoire").isVisible()) await ecran.getByTestId("Répertoire").fill("Essai");
    // Cmb_Campagne laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelRepertoire").click();
    await expect(page.getByText("La campagne d'affectation des parts sociales ,'est pas sélectionnée.", { exact: false }).first()).toBeVisible();
  });

  test("Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Img_Loupe").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    // Btn_Retour est sur le plan 2 de la fenêtre d'origine : Img_Loupe l'affiche d'abord.
    await ecran.getByTestId("Img_Loupe").first().click();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Retour").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Répertoire").isVisible()) await ecran.getByTestId("Répertoire").fill("Essai");
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création VITI_RECETTES_DOUANES.
    // Écriture attendue : création ZCODESPOSTAUX.
    // Écriture attendue : création VITI_SERVICES.
    // Écriture attendue : création VITI_COMMUNES.
    // Écriture attendue : création TYPE_APPORTEUR.
    // Écriture attendue : création TRANSPORTEURS.
    // Écriture attendue : création MODE_REGLEMENT.
    // Écriture attendue : création SECTEUR.
    // Écriture attendue : création DISTILLERIE_APPORTEUSE.
    // Écriture attendue : création SITES_DISTILLERIES.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION.
    // Écriture attendue : création CONTACTS.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création RACINE_COMPTABLE.
    // Écriture attendue : création APPORTEURS.
    // Écriture attendue : création DECLARATION_RECOLTE.
    // Écriture attendue : création CCCAVET4.
    // Écriture attendue : modification APPORTEURS.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : création PARTS_LIBELLE_MVT.
    // Écriture attendue : création PARTS_CODEMVT.
    // Écriture attendue : création PARTS_TYPES.
    // Écriture attendue : création PARTS_HISTORIQUE_MVT.
  });

  test("Valider — règle Fen_Import_MultiVin/RAD_VALIDE/R1 : Dialogue(\"Confirmez-vous l'importation des fichiers de Violes ?\") = 2", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Répertoire").isVisible()) await ecran.getByTestId("Répertoire").fill("Essai");
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous l'importation des fichiers de Violes ?", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("Répertoire").isVisible()) await ecran.getByTestId("Répertoire").fill("Essai");
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("BtnOK").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-donnees-de-multivin");
    const ecran = page.locator("[data-ecran=\"Fen_Import_MultiVin\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Fichier").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
