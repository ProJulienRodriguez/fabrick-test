import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Parametrage (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fen_Parametrage (« Paramètres »)", () => {
  test("Selecteur_Repertoire — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Image").click();
    await expect(page.locator("[data-ecran=\"Fen_Choix_Imprimante\"]")).toBeVisible();
  });

  test("OK — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("OK").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("OK — règle WCP2_CWD_Parametres_Configuration/Valide_Enregistrement_Parametres/R1 : TableauInfo(:tParametre_Configuration_Modifies, tiNombreLignes) > 0 ET bContinue ET PAS Fonctions_Internes.Verifier_Valeur_Parametre(sFamille, sClef, sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Cle : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Cle : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Cle : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET Val(sValeur) < Val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET Val(sValeur) > Val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET Val(sValeur) < Val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Fonctions_Internes/Verifier_Valeur_Parametre/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET Val(sValeur) > Val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("RTF").isVisible()) await ecran.getByTestId("RTF").fill("Essai");
    // Sel_Type_Param : liste à choisir (valeurs à reprendre de l'écran d'origine).
    await ecran.getByTestId("OK").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  // Btn_Valeur_Par_Defaut est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Valeur par défaut — cas nominal", async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Valeur_Par_Defaut").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail du paramètre — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-ecran=\"Fen_Parametrage\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Famille").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_Detail_Param\"]")).toBeVisible();
  });
});
