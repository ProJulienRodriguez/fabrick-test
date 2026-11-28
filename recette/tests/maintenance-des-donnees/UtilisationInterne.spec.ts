import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Modification_Directe (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L17 — Maintenance des données] Fen_Modification_Directe (« Utilisation Interne »)", () => {
  test("Mettre a jour la table — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_FiltreMAJTable").isVisible()) await ecran.getByTestId("SAI_FiltreMAJTable").fill("Essai");
    if (await ecran.getByTestId("SAI_CodeAExecuter").isVisible()) await ecran.getByTestId("SAI_CodeAExecuter").fill("Essai");
    if (await ecran.getByTestId("SAI_ResultatCode").isVisible()) await ecran.getByTestId("SAI_ResultatCode").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_MAJTable").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification sFichierEnCours.
    // Écriture attendue : modification sTable.
  });

  test("Mettre a jour la table — règle Fen_Modification_Directe/MAJ_Table/R1 : SansEspace(sFiltre) <> \"\" ET PAS HExécuteRequêteSQL(fic_Comptage, Fonctions_Internes.maconnexion, hRequêteSansCorrection, sRequete)", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_MAJTable").click();
    await expect(page.getByText("Filtre erroné", { exact: false }).first()).toBeVisible();
  });

  test("Mettre a jour la table — règle Fen_Modification_Directe/Controle_Valeur_Modifie/R1 : Table_Donnees..Modifié = Vrai ET bMessageConfirmation ET PAS OuiNon(oui, \"Des modifications ont été apportées à la table \" + sTable, \"Confirmez vous l'application de ces modifications ?\")", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_MAJTable").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HModifie échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Mettre a jour la table — règle Fen_Modification_Directe/Controle_Valeur_Modifie/R2 : Table_Donnees..Modifié = Vrai ET HLitRecherchePremier(sTable, {\"Table_Donnees._COL1\", indChamp}..LiaisonFichier, {\"Table_Donnees._COL1\", indChamp}) ET bEnregModifie ET PAS HModifie(sTable)", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_MAJTable").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Modification refusée ligne : [nLigneEnCours] ! Détail : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Mettre a jour la table — règle Fen_Modification_Directe/Controle_Valeur_Modifie/R3 : Table_Donnees..Modifié = Vrai ET PAS (HLitRecherchePremier(sTable, {\"Table_Donnees._COL1\", indChamp}..LiaisonFichier, {\"Table_Donnees._COL1\", indChamp}))", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_MAJTable").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Enregistrement non trouvé ligne : [nLigneEnCours] Validation annulée!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_FiltreMAJTable").isVisible()) await ecran.getByTestId("SAI_FiltreMAJTable").fill("Essai");
    if (await ecran.getByTestId("SAI_CodeAExecuter").isVisible()) await ecran.getByTestId("SAI_CodeAExecuter").fill("Essai");
    if (await ecran.getByTestId("SAI_ResultatCode").isVisible()) await ecran.getByTestId("SAI_ResultatCode").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_supprEnr").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : suppression sTable.
    // Écriture attendue : modification sTable.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer — règle Fen_Modification_Directe/Supprime_Enreg/R1 : PAS OuiNon(Non, \"Confirmez vous la suppression des enregistrements sélectionnés ?\")", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_supprEnr").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprime échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Supprimer — règle Fen_Modification_Directe/Supprimer_Enregistrement/R2 : HLitRecherchePremier(sTable, {\"Table_Donnees._COL1\", indChamp}..LiaisonFichier, {\"Table_Donnees._COL1\", indChamp}[nLigneEnCours]) ET PAS (HSupprime(sTable))", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_supprEnr").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Suppression refusée! Détail : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // BTN_Texte_Classe est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Texte Classe — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Texte_Classe").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : BTN_ExecuterLigne n'ouvre que Fen_Table_SQL, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Exécuter la requête — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ExecuterLigne").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre Fen_Table_SQL à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Exécuter la requête — règle Composant_Table/MDIOuvre_OU_Active/R1 : Fenetre_En_Cours(sAlias) ET PAS (bSilencieux) ET Dialogue(\"Une fenêtre \"\"%1\"\" est déjà ouverte. Voulez vous l'afficher?\", {sAlias, indFenetre}..titre) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ExecuterLigne").click();
    // Message calculé à l'origine : Une fenêtre "[{sAlias, indFenetre}..titre]" est déjà ouverte. Voulez vous l'afficher?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Sans objet : BTN_InfoErreur n'ouvre que FEN_AfficherMessage, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Détail de l'erreur — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_InfoErreur").click();
    // Ouvre FEN_AfficherMessage à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Ouvrir").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — règle Fen_Modification_Directe/Ouvrir_Requete/R1 : fSélecteur(\"\", \"\", \"Sélectionnez un fichier...\", \"Fichier SQL (*.sql)\" + TAB + \"*.sql\" + RC + \"Fichier texte (*.txt)\" + TAB + \"*.txt\" + RC + \"Tous les fichiers (*.*)\" + TAB + \"*.*\", \"*.sql\") <> \"\" ET fFichierExiste(sFichier) ET PAS (fOuvre(sFichier, foLecture) <> -1)", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Ouvrir").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer les requêtes — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Enregistrer").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer les requêtes — règle Fen_Modification_Directe/Enregistrer_Requetes/R1 : fSélecteur(\"\", \"\", \"Enregistrer les requêtes sous ...\", \"Fichier SQL (*.sql)\" + TAB + \"*.sql\", \"*.sql\", fselCrée + fselExiste) <> \"\" ET PAS (fOuvre(sFichier, foEcriture + foCréationSiInexistant) <> -1)", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Enregistrer").click();
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : BTN_ExecuterToutes n'ouvre que Fen_Table_SQL, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Exécuter toutes les requêtes — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ExecuterToutes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre Fen_Table_SQL à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Exécuter le code — cas nominal", async ({ page }) => {
    await page.goto("/#/utilisation-interne");
    const ecran = page.locator("[data-ecran=\"Fen_Modification_Directe\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_ExecuterCode").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
