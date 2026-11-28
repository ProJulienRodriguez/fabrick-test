import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_DRMDepot (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L3 — Déclarations réglementaires] Fen_DRMDepot (« Validation du dépôt de la DRM »)", () => {
  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("QUITT").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider (Entrée) — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Valider (Entrée) — règle Fen_DRMDepot/RAD_VALIDE/R1 : (1 <= Droite(sAAAAMM_A_Valider, 2) <= 12) = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await expect(page.getByText("Mois invalide", { exact: false }).first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Fen_DRMDepot/RAD_VALIDE/R2 : (1980 <= Gauche(sAAAAMM_A_Valider, 4) <= 2100) = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await expect(page.getByText("Mois invalide", { exact: false }).first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Fen_DRMDepot/RAD_VALIDE/R3 : val(sAAAAMM_A_Valider) > val(sAAAAMM_Now)", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    // Message calculé à l'origine : Mois de régie actuel [NuméroDeMoisVersLettre(dDate..mois)] [dDate..annee] Validation dépôt DRM pour le mois de [Sai_MoisAValider] non autorisé !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Fen_DRMDepot/RAD_VALIDE/R4 : ouinon(oui, \"Confirmez-vous la validation du dépôt de DRM pour le mois de \" + Sai_MoisAValider + \" ?\") = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    // Sai_MoisAValider laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Confirmez-vous la validation du dépôt de DRM pour le mois de [Sai_MoisAValider] ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider (Entrée) — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Validation").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Dévalider — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Devalider").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Dévalider — règle Fen_DRMDepot/Btn_Devalider.Clic/R1 : Gestion_Niveau_Securite.Demande_Autorisation(3) = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    await ecran.getByTestId("Btn_Devalider").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dévalider — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    await ecran.getByTestId("Btn_Devalider").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Dévalider — règle Fen_DRMDepot/RAD_DEVALIDE/R1 : (1 <= Droite(sAAAAMM_Valide, 2) <= 12) = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    await ecran.getByTestId("Btn_Devalider").click();
    await expect(page.getByText("Mois invalide", { exact: false }).first()).toBeVisible();
  });

  test("Dévalider — règle Fen_DRMDepot/RAD_DEVALIDE/R2 : (1980 <= Gauche(sAAAAMM_Valide, 4) <= 2100) = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("Sai_MoisValide").isVisible()) await ecran.getByTestId("Sai_MoisValide").fill("1");
    await ecran.getByTestId("Btn_Devalider").click();
    await expect(page.getByText("Mois invalide", { exact: false }).first()).toBeVisible();
  });

  test("Dévalider — règle Fen_DRMDepot/RAD_DEVALIDE/R3 : ouinon(non, \"Confirmez-vous la dévalidation du dépôt de DRM du mois de \" + Sai_MoisValide + \" ?\") = Faux", async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    // Sai_MoisValide laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("Sai_MoisAValider").isVisible()) await ecran.getByTestId("Sai_MoisAValider").fill("1");
    await ecran.getByTestId("Btn_Devalider").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Confirmez-vous la dévalidation du dépôt de DRM du mois de [Sai_MoisValide] ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Btn_Calendrier est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Btn_Calendrier — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/validation-du-depot-de-la-drm");
    const ecran = page.locator("[data-ecran=\"Fen_DRMDepot\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Calendrier").click();
    await expect(page.locator("[data-ecran=\"Fen_Selection_AAAAMM\"]")).toBeVisible();
  });
});
