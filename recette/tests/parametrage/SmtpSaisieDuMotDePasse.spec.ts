import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_SMTPMDP (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L4 — Paramétrage] Fen_SMTPMDP (« SMTP : saisie du mot de passe »)", () => {
  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("QUITT").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SMTPMDP").isVisible()) await ecran.getByTestId("SMTPMDP").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Validation").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/smtp-saisie-du-mot-de-passe");
    const ecran = page.locator("[data-ecran=\"Fen_SMTPMDP\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
