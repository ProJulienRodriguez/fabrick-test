import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_GPU_WD_Login (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L19 — Connexion] FEN_GPU_WD_Login (« Connexion »)", () => {
  // BTN_CreationCompte est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("S'inscrire — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_CreationCompte").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Connexion avec ... — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_1").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Connexion avec ... — règle FEN_GPU_WD_Login/OAuthConnecte/R1 : gbModeBaaS ET (Taille(bufCode) = 0 _OU_ ErreurDétectée)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_1").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle FEN_GPU_WD_Login/OAuthConnecte/R2 : gbModeBaaS ET (Taille(bufToken) = 0 _OU_ ErreurDétectée)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_1").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle FEN_GPU_WD_Login/OAuthConnecte/R3 : PAS (gbModeBaaS) ET ErreurDétectée", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_1").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — règle FEN_GPU_WD_Login/OAuthConnecte/R4 : PAS (gbModeBaaS) ET ErreurDétectée ET PAS gpwAjouteUtilisateur(oUtilisateur)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_1").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Connexion avec ... — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_2").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Connexion avec ... — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_3").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Connexion avec ... — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_4").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Connexion avec ... — cas nominal (5)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_5").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Connexion avec ... — cas nominal (6)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Connexion_6").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
  });

  test("Se connecter — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("INT_Confiance").isVisible()) await ecran.getByTestId("INT_Confiance").check();
    if (await ecran.getByTestId("SAI_Code2FA").isVisible()) await ecran.getByTestId("SAI_Code2FA").fill("Essai");
    if (await ecran.getByTestId("SAI_Code2FA1").isVisible()) await ecran.getByTestId("SAI_Code2FA1").fill("Essai");
    if (await ecran.getByTestId("SAI_MotPasse1").isVisible()) await ecran.getByTestId("SAI_MotPasse1").fill("Essai");
    if (await ecran.getByTestId("SAI_Login1").isVisible()) await ecran.getByTestId("SAI_Login1").fill("Essai");
    if (await ecran.getByTestId("SAI_Email").isVisible()) await ecran.getByTestId("SAI_Email").fill("Essai");
    if (await ecran.getByTestId("SAI_Email_MDP").isVisible()) await ecran.getByTestId("SAI_Email_MDP").fill("Essai");
    if (await ecran.getByTestId("SAI_AncienMotPasse").isVisible()) await ecran.getByTestId("SAI_AncienMotPasse").fill("Essai");
    if (await ecran.getByTestId("SAI_NouveauMotPasse").isVisible()) await ecran.getByTestId("SAI_NouveauMotPasse").fill("Essai");
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    if (await ecran.getByTestId("INT_ConnexionAuto").isVisible()) await ecran.getByTestId("INT_ConnexionAuto").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Connexion").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : création GPU_HistoMdp.
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R1 : goUtilisateur.MotDePasseASaisir ET PAS SAI_MotPasse.EstValide", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("INT_Confiance").isVisible()) await ecran.getByTestId("INT_Confiance").check();
    if (await ecran.getByTestId("SAI_Code2FA").isVisible()) await ecran.getByTestId("SAI_Code2FA").fill("Essai");
    if (await ecran.getByTestId("SAI_Code2FA1").isVisible()) await ecran.getByTestId("SAI_Code2FA1").fill("Essai");
    if (await ecran.getByTestId("SAI_MotPasse1").isVisible()) await ecran.getByTestId("SAI_MotPasse1").fill("Essai");
    if (await ecran.getByTestId("SAI_Login1").isVisible()) await ecran.getByTestId("SAI_Login1").fill("Essai");
    if (await ecran.getByTestId("SAI_Email").isVisible()) await ecran.getByTestId("SAI_Email").fill("Essai");
    if (await ecran.getByTestId("SAI_Email_MDP").isVisible()) await ecran.getByTestId("SAI_Email_MDP").fill("Essai");
    if (await ecran.getByTestId("SAI_AncienMotPasse").isVisible()) await ecran.getByTestId("SAI_AncienMotPasse").fill("Essai");
    if (await ecran.getByTestId("SAI_NouveauMotPasse").isVisible()) await ecran.getByTestId("SAI_NouveauMotPasse").fill("Essai");
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SAI_MotPasse laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_ConnexionAuto").isVisible()) await ecran.getByTestId("INT_ConnexionAuto").check();
    await ecran.getByTestId("BTN_Connexion").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R2 : clUtilisateur.DoubleAuthentification = 1", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    await ecran.getByTestId("BTN_Connexion").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R3 : bConnexionOk _ET_ clUtilisateur.DoubleAuthentification = 2", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    await ecran.getByTestId("BTN_Connexion").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R4 : PAS bConnexionOk ET nCode = gpwErreur", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    await ecran.getByTestId("BTN_Connexion").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R5 : PAS bConnexionOk ET (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    await ecran.getByTestId("BTN_Connexion").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Se connecter — règle FEN_GPU_WD_Login/BTN_Connexion.Clic/R6 : PAS bConnexionOk ET PAS (nCode = gpwErreur) ET PAS (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    await ecran.getByTestId("BTN_Connexion").click();
    // Message calculé à l'origine : Erreur de connexion [ErreurInfo(errRésumé)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("BTN_Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Se_connecter1").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Valider — règle FEN_GPU_WD_Login/BTN_Se_connecter1.Clic/R1 : Taille(bufToken) = 0 _OU_ ErreurDétectée", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Se_connecter1").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [ErreurInfo(errRésumé)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Activer la double authentification — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ACTIVER2FA").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer la double authentification — règle FEN_GPU_WD_Login/BTN_ACTIVER2FA.Clic/R1 : PAS COL_GPU_WD.bRecupInfoDoubleAuthentification(sCleTOTP, sLien, sErreur)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ACTIVER2FA").click();
    // Message calculé à l'origine : [message traduit non lisible dans les sources] [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider et se connecter — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_VALIDER2FA").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Valider et se connecter — règle FEN_GPU_WD_Login/BTN_VALIDER2FA.Clic/R1 : PAS DoubleAuthVérifieCode(nCode, sCleTOTP)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_VALIDER2FA").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider et se connecter — règle FEN_GPU_WD_Login/BTN_VALIDER2FA.Clic/R2 : PAS COL_GPU_WD.bActiveDoubleAuthentification(sCleTOTP, sErreur)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_VALIDER2FA").click();
    // Message calculé à l'origine : [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Inscription").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réinitialiser le mot de passe — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_ReinitMotPasse").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer le mot de passe — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("INT_Confiance").isVisible()) await ecran.getByTestId("INT_Confiance").check();
    if (await ecran.getByTestId("SAI_Code2FA").isVisible()) await ecran.getByTestId("SAI_Code2FA").fill("Essai");
    if (await ecran.getByTestId("SAI_Code2FA1").isVisible()) await ecran.getByTestId("SAI_Code2FA1").fill("Essai");
    if (await ecran.getByTestId("SAI_MotPasse1").isVisible()) await ecran.getByTestId("SAI_MotPasse1").fill("Essai");
    if (await ecran.getByTestId("SAI_Login1").isVisible()) await ecran.getByTestId("SAI_Login1").fill("Essai");
    if (await ecran.getByTestId("SAI_Email").isVisible()) await ecran.getByTestId("SAI_Email").fill("Essai");
    if (await ecran.getByTestId("SAI_Email_MDP").isVisible()) await ecran.getByTestId("SAI_Email_MDP").fill("Essai");
    if (await ecran.getByTestId("SAI_AncienMotPasse").isVisible()) await ecran.getByTestId("SAI_AncienMotPasse").fill("Essai");
    if (await ecran.getByTestId("SAI_NouveauMotPasse").isVisible()) await ecran.getByTestId("SAI_NouveauMotPasse").fill("Essai");
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    if (await ecran.getByTestId("INT_ConnexionAuto").isVisible()) await ecran.getByTestId("INT_ConnexionAuto").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_ModifMotPasse").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : création GPU_HistoMdp.
    // Écriture attendue : modification GPU_HistoMdp.
  });

  test("Enregistrer le mot de passe — règle FEN_GPU_WD_Login/Controle_Validite_Expiration_MotPasse/R1 : HLitRechercheDernier(GPU_HistoMdp, Login, SAI_Login) ET dDateActuelle > dDateButoire", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    // SAI_Login laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_Confiance").isVisible()) await ecran.getByTestId("INT_Confiance").check();
    if (await ecran.getByTestId("SAI_Code2FA").isVisible()) await ecran.getByTestId("SAI_Code2FA").fill("Essai");
    if (await ecran.getByTestId("SAI_Code2FA1").isVisible()) await ecran.getByTestId("SAI_Code2FA1").fill("Essai");
    if (await ecran.getByTestId("SAI_MotPasse1").isVisible()) await ecran.getByTestId("SAI_MotPasse1").fill("Essai");
    if (await ecran.getByTestId("SAI_Login1").isVisible()) await ecran.getByTestId("SAI_Login1").fill("Essai");
    if (await ecran.getByTestId("SAI_Email").isVisible()) await ecran.getByTestId("SAI_Email").fill("Essai");
    if (await ecran.getByTestId("SAI_Email_MDP").isVisible()) await ecran.getByTestId("SAI_Email_MDP").fill("Essai");
    if (await ecran.getByTestId("SAI_AncienMotPasse").isVisible()) await ecran.getByTestId("SAI_AncienMotPasse").fill("Essai");
    if (await ecran.getByTestId("SAI_NouveauMotPasse").isVisible()) await ecran.getByTestId("SAI_NouveauMotPasse").fill("Essai");
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    if (await ecran.getByTestId("INT_ConnexionAuto").isVisible()) await ecran.getByTestId("INT_ConnexionAuto").check();
    await ecran.getByTestId("BTN_ModifMotPasse").click();
    await expect(page.getByText("Votre mot de passe à expiré. Changez votre mot de passe.", { exact: false }).first()).toBeVisible();
  });

  test("Annuler — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Validation — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Validation").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Ok — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_RetourMessage").click();
    await expect(ecran.first()).toBeVisible();
  });

  // BTN_MotPasseOublie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mot de passe oublié ? — cas nominal", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_MotPasseOublie").click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // BTN_MotPasseOublie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mot de passe oublié ? — règle FEN_GPU_WD_Login/BTN_MotPasseOublie.Clic/R1 : PAS (gbModeBaaS) ET SAI_Login = \"\"", async ({ page }) => {
    await page.goto("/#/connexion");
    const ecran = page.locator("[data-ecran=\"FEN_GPU_WD_Login\"]");
    await expect(ecran.first()).toBeVisible();
    // SAI_Login laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_Confiance").isVisible()) await ecran.getByTestId("INT_Confiance").check();
    if (await ecran.getByTestId("SAI_Code2FA").isVisible()) await ecran.getByTestId("SAI_Code2FA").fill("Essai");
    if (await ecran.getByTestId("SAI_Code2FA1").isVisible()) await ecran.getByTestId("SAI_Code2FA1").fill("Essai");
    if (await ecran.getByTestId("SAI_MotPasse1").isVisible()) await ecran.getByTestId("SAI_MotPasse1").fill("Essai");
    if (await ecran.getByTestId("SAI_Login1").isVisible()) await ecran.getByTestId("SAI_Login1").fill("Essai");
    if (await ecran.getByTestId("SAI_Email").isVisible()) await ecran.getByTestId("SAI_Email").fill("Essai");
    if (await ecran.getByTestId("SAI_Email_MDP").isVisible()) await ecran.getByTestId("SAI_Email_MDP").fill("Essai");
    if (await ecran.getByTestId("SAI_AncienMotPasse").isVisible()) await ecran.getByTestId("SAI_AncienMotPasse").fill("Essai");
    if (await ecran.getByTestId("SAI_NouveauMotPasse").isVisible()) await ecran.getByTestId("SAI_NouveauMotPasse").fill("Essai");
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_MotPasse").isVisible()) await ecran.getByTestId("SAI_MotPasse").fill("Essai");
    if (await ecran.getByTestId("INT_ConnexionAuto").isVisible()) await ecran.getByTestId("INT_ConnexionAuto").check();
    await ecran.getByTestId("BTN_MotPasseOublie").click();
    // Message calculé à l'origine : message traduit non lisible dans les sources.
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
