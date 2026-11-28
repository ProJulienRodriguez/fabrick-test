import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FI_TAB_CIRCUIT_DOC (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] FI_TAB_CIRCUIT_DOC (« FI_TAB_CIRCUIT_DOC »)", () => {
  test("Doc — cas nominal", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("COL_Trombone").click();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Doc — règle Fonctions_Internes/Affiche_Doc/R1 : PAS HLitRecherchePremier(GED_DOC, IDDoc, nIdDoc)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("COL_Trombone").click();
    await expect(page.getByText("Document introuvable", { exact: false }).first()).toBeVisible();
  });

  test("Doc — règle Fonctions_Internes/Affiche_Doc/R2 : PAS HExtraitMémo(GED_DOC, Doc_binaire, sFicDestination)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("COL_Trombone").click();
    await expect(page.getByText("Impossible de récupérer le document", { exact: false }).first()).toBeVisible();
  });

  test("Doc — règle Fonctions_Internes/Affiche_Doc/R3 : PAS LanceAppliAssociée(sFicDestination)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("COL_Trombone").click();
    // Message calculé à l'origine : Impossible d'ouvrir le document info mémo : [HInfoMémo(GED_DOC, Doc_binaire)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau — cas nominal", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("NOUVEAU").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre CIRCUIT_fic à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : création GED_OBJET.
    // Écriture attendue : création GED_DOC.
    // Écriture attendue : modification GED_DOC.
  });

  test("Nouveau — règle FI_TAB_CIRCUIT_DOC/Controle_Object_ICS/R1 : nNumEnr = 0 ET ExécuteTraitement(FenEnExécution() + \".\" + sProcedure_Validation_Fiche_Appelante, trtProcédureProjet)", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    // Message calculé à l'origine : Numéro d'enregistrement de la table : [sFichier] invalide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Nouveau — règle FI_TAB_CIRCUIT_DOC/Controle_Object_ICS/R3 : nIDObject_ICS = 0 ET PAS HAjoute(GED_OBJET)", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    await expect(page.getByText("Impossible de créer l'objet", { exact: false }).first()).toBeVisible();
  });

  test("Nouveau — règle Agate/AjouteDoc/R2 : bAjoutHorsCircuit = Faux ET TableauCherche(Fonctions_Internes.tTabTypesDocs, tcLinéairePremier, \"sTable\", sFichier) < 1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    // Message calculé à l'origine : Aucun type de document n'a été associé à la table : [sFichier]dans Agate.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HAjoute échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Nouveau — règle Agate/AjouteDoc/R3 : GET_idObjet(sFichier, nId) = 0 ET PAS HAjoute(GED_OBJET)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    await expect(page.getByText("Impossible de créer l'objet", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("SUPPRIME").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre CIRCUIT_fic à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : suppression GED_CIRCUIT.
    // Écriture attendue : création GED_CIRCUIT.
    // Écriture attendue : création GED_OBJET.
    // Écriture attendue : création GED_DOC.
    // Écriture attendue : modification GED_DOC.
    // Écriture attendue : modification GED_OBJET.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer — règle FI_TAB_CIRCUIT_DOC/SUPPRIME.Clic/R1 : ouinon(non, \"Voulez-vous supprimer l'enregistrement ?\") ET HErreurIntegrite()", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Sans objet : MODIFIER n'ouvre que CIRCUIT_fic, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Ouvre CIRCUIT_fic à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
  });

  test("Modifier... — règle Fonctions_Internes/Zdebloquenumenr/R1 : HErreurBlocage() ET z = 5", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Deuxième tentative..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier... — règle Fonctions_Internes/Zdebloquenumenr/R2 : HErreurBlocage() ET z = 10", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/tab-circuit-doc");
    const ecran = page.locator("[data-ecran=\"FI_TAB_CIRCUIT_DOC\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("COL_IDObject_ICS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icônes..
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
