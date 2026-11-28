import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_EMAILING_ENTETE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L9 — Courriers et liens] Fiche_EMAILING_ENTETE (« Fiche envoi de courriel »)", () => {
  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton1").click();
    // Dialogue attendu : erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — règle Fiche_EMAILING_ENTETE/Bouton1.Clic/R1 : PAS (HAttacheMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sFichier))", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton1").click();
    // Message calculé à l'origine : [HErreurInfo(hErrMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_aucun3").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_tous3").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_tous2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_aucun2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_tous").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_aucun").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_tous1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton_aucun1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification EMAILING_DETAIL.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R1 : Table_emailing..vide", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("SEL_MODEENVOI").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("SEL_MODEENVOI").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("ENVOYER").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R2 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET OuiNon(Oui, \"Voulez-vous lancer l'envoi des emails ?\") = Non", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R3 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET SansEspace(srep) = \"\"", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("Impossible de déterminer le répertoire par défaut.", { exact: false }).first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R4 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET PAS fRepCrée(srep)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R5 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET SEL_MODEENVOI = 1 ET OutlookOuvreSession(\"\") = 0", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Impossible d'ouvrir la session outlook. [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R6 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET PAS (SEL_MODEENVOI = 1) ET PAS EmailOuvreSessionSMTP(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"EmailingSMTPuser\"), decrypte(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"EmailingSMTPMDP\"), \"***\", compresseChaîneCourte), Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"EmailingSMTPAdresseServeur\"), Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"EmailingSMTPNumPort\"), Faux, noption)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Impossible d'établir la connexion [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R7 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET SansEspace(PIECEJOINTE_COMPLEMENTAIRE_NOM) <> \"\" ET PAS HExtraitMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sCheminPJ_Comp)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Extraction de la pièce complémentaire échouée. [herreurinfo(hErrMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R8 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET HErreurBlocage()", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("Fichier EMAILING_DETAIL bloqué par un autre poste. Veuillez le libérer.", { exact: false }).first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R9 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, Table_emailing.IDEMAILING_DETAIL, hBlocageEcriture) ET HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, snompdf) = Vrai ET SEL_MODEENVOI = 1 ET PAS EmailEnvoieMessage(nIDSession, MonMessage, emailOptionEncodeEntête)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Impossible d'envoyer l'email : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R10 : (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, Table_emailing.IDEMAILING_DETAIL, hBlocageEcriture) ET HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, snompdf) = Vrai ET PAS (SEL_MODEENVOI = 1) ET PAS EmailEnvoieMessage(Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"EmailingSMTPuser\"), MonMessage)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Impossible d'envoyer l'email : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R11 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET OuiNon(Oui, \"Voulez-vous lancer la génération des fichiers pour Jade ?\") = Non", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R12 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET fRépertoireExiste(srep) ET PAS fRepSupprime(srep, frRécursif)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le répertoire : [srep] est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R13 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET fRepCrée(srep) ET SansEspace(PIECEJOINTE_COMPLEMENTAIRE_NOM) <> \"\" ET PAS HExtraitMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sCheminPJ_Comp)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Extraction de la pièce complémentaire échouée. [HErreurInfo(hErrMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R14 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET fRepCrée(srep) ET PAS (fOuvre(srep + \"\\Detail_Mailing.txt\", foCréation + foLectureEcriture) <> -1)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R15 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET fRepCrée(srep) ET Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") = Vrai ET fRépertoireExiste(srep) ET PAS fRepSupprime(srep, frRécursif)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le répertoire : [srep] est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R16 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET fRepCrée(srep) ET Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") = Vrai ET PAS (fOuvre(srep + \"\\Detail_Mailing.txt\", foCréation + foLectureEcriture) <> -1)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Fiche_EMAILING_ENTETE/ENVOYER.Clic/R17 : PAS (SEL_MODEENVOI = 1 OU SEL_MODEENVOI = 3) ET PAS (fRepCrée(srep))", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    if (await ecran.getByTestId("HEURE").isVisible()) await ecran.getByTestId("HEURE").fill("12:00");
    if (await ecran.getByTestId("LIBELLE").isVisible()) await ecran.getByTestId("LIBELLE").fill("Essai");
    if (await ecran.getByTestId("OBJETDUMAIL").isVisible()) await ecran.getByTestId("OBJETDUMAIL").fill("Essai");
    if (await ecran.getByTestId("CORPSDUMAIL").isVisible()) await ecran.getByTestId("CORPSDUMAIL").fill("Essai");
    if (await ecran.getByTestId("DEMANDEACCUSEDELECTURE").isVisible()) await ecran.getByTestId("DEMANDEACCUSEDELECTURE").check();
    if (await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").isVisible()) await ecran.getByTestId("PIECEJOINTE_COMPLEMENTAIRE_NOM").fill("Essai");
    if (await ecran.getByTestId("STATUTENVOI_ENTETE").isVisible()) await ecran.getByTestId("STATUTENVOI_ENTETE").fill("Essai");
    // SEL_MODEENVOI laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("SEL_MODEENVOI").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("SEL_MODEENVOI").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Envoyer — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("SEL_MODEENVOI").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("SEL_MODEENVOI").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Envoyer — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByTestId("SEL_MODEENVOI").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("SEL_MODEENVOI").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("ENVOYER").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-ecran=\"Fiche_EMAILING_ENTETE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Okad1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
