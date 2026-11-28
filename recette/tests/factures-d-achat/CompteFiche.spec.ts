import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FENBEEFACT_Compte_fic (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L13 — Factures d'achat] FENBEEFACT_Compte_fic (« Compte (fiche) »)", () => {
  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle FENBEEFACT_Compte_fic/RAD_AFFICHE/R1 : PAS (sModeAppel = \"Création\") ET PAS (sModeAppel = \"Modif\") ET PAS (sModeAppel = \"Consultation\")", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : Mode d'appel de fenêtre incorrect: [sModeAppel].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/GET_IpPublique/R1 : ErreurDétectée", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [ErreurInfo(errComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R1 : Wlib10 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R2 : Wlib9 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R3 : Wlib8 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R4 : Wlib7 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R5 : Wlib6 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R6 : Wlib5 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R7 : Wlib4 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R8 : Wlib3 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R9 : Wlib2 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // MODIFIER2 est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Modifier... — règle Procedures_Internes/Zinfo/R10 : Wlib1 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("MODIFIER2").click();
    // Message calculé à l'origine : [Wlib1].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("ANNULE — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("ANNULE1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (Entrée) — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Identifiant1").isVisible()) await ecran.getByTestId("SAI_Identifiant1").fill("Essai");
    if (await ecran.getByTestId("SAI_Secret").isVisible()) await ecran.getByTestId("SAI_Secret").fill("Essai");
    if (await ecran.getByTestId("SAI_IP_publique").isVisible()) await ecran.getByTestId("SAI_IP_publique").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("VALIDE").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : création DF_COMPTE.
    // Écriture attendue : création DF_COMPTE_SOCIETE.
    // Écriture attendue : modification sNomFic.
    // Écriture attendue : suppression DF_USER.
    // Écriture attendue : création DF_USER.
    // Écriture attendue : modification DF_USER.
  });

  test("Contrôle de validité de compte — cas nominal", async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Gestion_BeeFact/GBEEFACT_IN_Validite_Compte/R1 : PAS (ErreurDétectée) ET cMaRéponse.CodeEtat = 401 ET balerte", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    await expect(page.getByText("401 Connexion à Bee-Fact refusée", { exact: false }).first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R1 : Wlib10 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9] [Wlib10].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R2 : Wlib9 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8] [Wlib9].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R3 : Wlib8 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7] [Wlib8].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R4 : Wlib7 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6] [Wlib7].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R5 : Wlib6 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5] [Wlib6].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R6 : Wlib5 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4] [Wlib5].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R7 : Wlib4 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3] [Wlib4].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R8 : Wlib3 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2] [Wlib3].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R9 : Wlib2 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1] [Wlib2].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle de validité de compte — règle Procedures_Internes/Zerreur/R10 : Wlib1 <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/compte-fiche");
    const ecran = page.locator("[data-ecran=\"FENBEEFACT_Compte_fic\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Login").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Controle_de_validité_de_compte").click();
    // Message calculé à l'origine : [Wlib1].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
