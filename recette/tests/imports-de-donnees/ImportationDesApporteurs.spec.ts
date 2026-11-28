import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Import_Apporteurs (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L18 — Imports de données] Fen_Import_Apporteurs (« Importation des apporteurs »)", () => {
  test("Retour — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Retour").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SelFichier").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R1 : SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    await expect(page.getByText("Veuillez sélectionner un fichier d'importation", { exact: false }).first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R2 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.code = \"\"", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    await expect(page.getByText("Code apporteur vide", { exact: false }).first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R3 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = \"\") ET HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_APPORTEUR.code)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Code apporteur déjà existant [Table_APPORTEUR.code].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R4 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS (Table_Apporteur.code = \"\") ET TableCherche(CODE, Table_Apporteur.code, rechercheIdentique, Table_Apporteur + 1) > 0", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Code apporteur en double dans le fichier [Table_Apporteur.Code].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R5 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET PAS HLitRecherchePremier(TYPE_APPORTEUR, CODE, Table_Apporteur.Type_apporteur)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Type apporteur inconnu [Table_Apporteur.Type_apporteur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R6 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Date_naissance <> \"\" ET PAS DateValide(Table_Apporteur.Date_naissance)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Date naissance invalide [Table_Apporteur.Date_naissance].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R7 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Site_apporteur <> \"\" ET PAS HLitRecherchePremier(SITES_DISTILLERIES, CODE_SITE, Table_Apporteur.Site_apporteur)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Site apporteur inconnu [Table_Apporteur.Site_apporteur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R8 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Distillerie_apporteuse <> \"\" ET PAS HLitRecherchePremier(DISTILLERIE_APPORTEUSE, code, Table_Apporteur.Distillerie_apporteuse)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Distillerie apporteuse inconnu [Table_Apporteur.Distillerie_apporteuse].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R9 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Groupement_code <> \"\" ET PAS HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, Table_Apporteur.Groupement_code)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Groupement inconnu [Table_Apporteur.Groupement_code].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R10 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Commune_déclaration <> \"\" ET PAS HLitRecherchePremier(VITI_COMMUNES, CODE, Table_Apporteur.Commune_déclaration)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Commune de déclaration inconnue [Table_Apporteur.Commune_déclaration].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R11 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Contact_fonction <> \"\" ET PAS HLitRecherchePremier(Contact_fonction, Code, Table_Apporteur.Contact_fonction)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Code fonction du contact inconnu [Table_Apporteur.Contact_fonction].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R12 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Zone_viticole <> \"\" ET PAS HLitRecherchePremier(ZONE_VITICOLE, CODE, Table_Apporteur.Zone_viticole)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Zone viticole inconnue [Table_Apporteur.Zone_viticole].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R13 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Raison_sociale = \"\"", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    await expect(page.getByText("Raison sociale doit être non vide", { exact: false }).first()).toBeVisible();
  });

  test("SelFichier — règle Fen_Import_Apporteurs/controles_champs/R14 : PAS (SAI_Fichier = \"\" _OU_ fFichierExiste(SAI_Fichier) = Faux) ET Table_Apporteur.Adresse_comunication PAS DANS (0, 1)", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    // SAI_Fichier laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("SelFichier").click();
    // Message calculé à l'origine : Adresse communication doit être égal à 0 ou 1 [Table_Apporteur.Adresse_comunication].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_Fichier").isVisible()) await ecran.getByTestId("SAI_Fichier").fill("Essai");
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
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création APPORTEURS.
    // Écriture attendue : création contacts.
    // Écriture attendue : création APPORTEURS_CONTACTS.
    // Écriture attendue : création ZCODESPOSTAUX.
  });

  test("Valider — règle Fen_Import_Apporteurs/RAD_VALIDE/R1 : Dialogue(\"Confirmez-vous l'importation du fichier apporteur ?\") = 2", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Confirmez-vous l'importation du fichier apporteur ?", { exact: false }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/importation-des-apporteurs");
    const ecran = page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Code").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
