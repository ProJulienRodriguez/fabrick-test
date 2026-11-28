import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENBEEFACT_Compte_Tab (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L13 — Factures d'achat] FENBEEFACT_Compte_Tab (« Liste de comptes »)", () => {
  // CONSULTE est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Consultation — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("CONSULTE").click();
    await expect(page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]")).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    await expect(page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]")).toBeVisible();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R1 : Wlib10 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R2 : Wlib9 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R3 : Wlib8 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R4 : Wlib7 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R5 : Wlib6 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R6 : Wlib5 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R7 : Wlib4 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R8 : Wlib3 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R9 : Wlib2 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R10 : Wlib1 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : [Wlib1].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Ecrans/Zdebloquenumenr/R1 : HErreurBlocage() ET z = 5", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Deuxième tentative..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Ecrans/Zdebloquenumenr/R2 : HErreurBlocage() ET z = 10", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER").click();
    // Message calculé à l'origine : Problèmes grave lors d'un débloquage d'enregistrement sur le fichier [_Nomfic], code erreur : [HErreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icones..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("SUPPRIME").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : suppression sNomFic.
    // Écriture attendue : suppression DF_COMPTE_SOCIETE.
  });

  test("Supprimer (Suppr) — règle FENBEEFACT_Compte_Tab/SUPPRIME.Clic/R1 : Zouinon(non, sMessageSuppression) ET HErreurIntegrite()", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // Message calculé à l'origine : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R1 : Wlib10 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9, Wlib10) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R2 : Wlib9 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8, Wlib9) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R3 : Wlib8 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7, Wlib8) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R4 : Wlib7 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6, Wlib7) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R5 : Wlib6 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5, Wlib6) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R6 : Wlib5 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4, Wlib5) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R7 : Wlib4 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3, Wlib4) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R8 : Wlib3 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2, Wlib3) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R9 : Wlib2 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1, Wlib2) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle Procedures_Internes/Zouinon/R10 : Wlib1 <> \"\" ET PAS (ouinon(Wouinon2, Wlib1) = oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("SUPPRIME").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  // NOUVEAU est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("NOUVEAU").click();
    await expect(page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]")).toBeVisible();
  });

  test("Synchronisation — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Synchronisation").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification req_bannette.
    // Écriture attendue : création DF_BANNETTE.
    // Écriture attendue : création DF_BANNETTE_SOCIETE.
  });

  test("Synchronisation — règle Procedures_Internes/Get_Info_UserCourant/R1 : bUser_existe = Faux _ET_ bMultiSociete ET HLitRecherchePremier(DF_COMPTE_SOCIETE, CLE, NomLogiciel) ET bChangementSociete ET PAS (Zouinon(Faux, \"Vous n'avez pas de compte dans cette société \" + NomLogiciel, \"Vous voulez utiliser un compte existant de cette société ?\"))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Synchronisation").click();
    // Message calculé à l'origine : Veuillez associer votre profil à un compte de cette société [NomLogiciel]..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Synchronisation — règle Procedures_Internes/Get_Info_UserCourant/R2 : bUser_existe = Faux _ET_ bMultiSociete ET PAS (HLitRecherchePremier(DF_COMPTE_SOCIETE, CLE, NomLogiciel)) ET bChangementSociete", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Synchronisation").click();
    await expect(page.getByText("Aucun compte n’a été créé pour cette société.", { exact: false }).first()).toBeVisible();
  });

  test("Synchronisation — règle Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R2 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 405", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Synchronisation").click();
    await expect(page.getByText("405 Requête refusée par Bee-Fact", { exact: false }).first()).toBeVisible();
  });

  test("Synchronisation — règle Gestion_BeeFact/GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token/R3 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 429", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Synchronisation").click();
    await expect(page.getByText("429 Dépassement du nombre de requêtes envoyées par minute", { exact: false }).first()).toBeVisible();
  });

  test("Synchronisation — règle Gestion_BeeFact/GBEEFACT_IN_Genere_Token/R1 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Synchronisation").click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).first()).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-de-comptes");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_Tab\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("col_nom").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("FERMER").click();
    await expect(ecran.first()).toBeHidden();
  });
});
