import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fen_Principale (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L0 — Socle] Fen_Principale (« Ecran Principal »)", () => {
  test("Société — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Société").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_SOCIETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Société — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Société").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Société — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Société").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Société — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Société").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Journal").click();
    await expect(page.locator("[data-ecran=\"FEN_ListeJournalDeBord\"]")).toBeVisible();
  });

  test("Campagnes — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Campagne").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CAMPAGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Débloquer la sélection de campagne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DebloqueCampagne").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Débloquer la sélection de campagne — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DebloqueCampagne").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fin de campagne — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SOCIETE.
    // Écriture attendue : création CAMPAGNES.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification APPORTEURS.
  });

  test("Fin de campagne — règle Menu/Menu_Fin_De_Campagne/R1 : Ecrans.MDIRenvoie_Nbre_Fenetres_Ouvertes(Faux) > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    await expect(page.getByText("Veuillez fermer toutes les fenêtres avant de procéder à la fin de campagne.", { exact: false }).first()).toBeVisible();
  });

  test("Fin de campagne — règle Menu/Menu_Fin_De_Campagne/R2 : PAS DateValide(dDateCloturePart)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    await expect(page.getByText("Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne.", { exact: false }).first()).toBeVisible();
  });

  test("Fin de campagne — règle Menu/Menu_Fin_De_Campagne/R3 : OuiNon(nON, \"Vous allez effectuer la fin de campagne.\", \"Confirmez-vous votre choix ?\") = Non", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin de campagne — règle Menu/Menu_Fin_De_Campagne/R4 : OuiNon(Non, \"ATTENTION : 2ème confirmation, ce choix est irréversible.\", \"Vous allez effectuer la fin de campagne.\", \"Confirmez-vous votre choix ?\") = Non", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin de campagne — règle Menu/Menu_Fin_De_Campagne/R5 : Gestion_Niveau_Securite.Demande_Autorisation(3, \"Fin de campagne\", \"Saisissez le mot de passe pour confirmer la fin de la campagne : \" + variables.nCampagneEnCours, Faux) ET htrouve(SOCIETE) ET Bcampagne_deja_ouverte", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : La campagne [nCampagne] a déjà été ouverte. Le report des compléments Apporteurs ne sera pas effectué..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fin de campagne — règle Gestion_Apporteurs/RecalculDate_Fin_Engagement/R1 : PAS bSilencieux _ET_ OuiNon(Oui, \"Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?\", \"Durée d'engagement : \" + nDureeEngagement + \" an(s)\", \"Engagement sera validé au \" + DateVersChaîne(sDateJour)) = Non", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Fin_Campagne").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Couper — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Couper").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Copier — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Copier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Coller — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Coller").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Quitter — règle Fen_Principale/Termine/R1 : OuiNon(Oui, \"Confirmez-vous la fin de votre session ?\") = Oui", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle Fen_Principale/Termine/R2 : PAS (OuiNon(Oui, \"Confirmez-vous la fin de votre session ?\") = Oui)", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle Ecrans/MDI_Demande_Fermeture_Mere/R1 : PAS (MDIRenvoie_Racine_ALias(MDIActive()) ~= \"Fen_Entree\") OU MDIRenvoie_Nbre_Fenetres_Ouvertes() > 1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R1 : taille(sFamille) = 0 OU taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R3 : Taille(sValeur) > 255", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R4 : bRetour ET PAS Est_Parametre_Valide(sFamille, sClef)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R5 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"B\" ET sValeur <> \"0\" ET sValeur <> \"1\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R6 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET PAS EstNumérique(sValeur)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R7 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET NombreDecimale > SYS_PARAMS_DEFINITIONS.Nombre_Decimale", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme nombre de décimale(s) : [SYS_PARAMS_DEFINITIONS.Nombre_Decimale].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R8 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [SYS_PARAMS_DEFINITIONS.Borne_Min].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R9 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"N\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [SYS_PARAMS_DEFINITIONS.Borne_Max].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R10 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET PAS DateValide(sValeur) ET sValeur <> \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R11 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Min <> \"\" ET val(sValeur) < val(SYS_PARAMS_DEFINITIONS.Borne_Min)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne minimum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Min)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle Composant_Parametres/Parametre_Ecrit/R12 : bRetour ET Est_Parametre_Valide(sFamille, sClef) ET SYS_PARAMS_DEFINITIONS.Type_De_Valeur = \"D\" ET SYS_PARAMS_DEFINITIONS.Borne_Max <> \"\" ET val(sValeur) > val(SYS_PARAMS_DEFINITIONS.Borne_Max)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_Quitter").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le paramètre [SYS_PARAMS_DEFINITIONS.Titre] a comme borne maximum : [DateVersChaîne(SYS_PARAMS_DEFINITIONS.Borne_Max)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Début — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_analyseurDebut").click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_AnalyseurFin").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Appliquer les correctifs — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Correctifs").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : création PAYS.
    // Écriture attendue : création ALCOOL_OBTENU.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    // Écriture attendue : modification PREFACTURES_ENTETES.
    await expect(ecran.first()).toBeVisible();
  });

  test("Appliquer les correctifs — règle Fen_Principale/BTN_Correctifs.Clic/R1 : SAI_VersionCorrectifs ~~ \"\"", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    // SAI_VersionCorrectifs laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("BTN_Correctifs").click();
    await expect(page.getByText("Pas de n° de version saisi!", { exact: false }).first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Appliquer les correctifs — règle Gestion_Stocks/Recalcule_Stocks/R3 : HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    await ecran.getByTestId("BTN_Correctifs").click();
    // Message calculé à l'origine : Suppression des lignes de stocks échouées, opération abandonnée [sErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Exécuter Script — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_DebugExeScript").click();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Util. Interne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_OuvreUtilInterne").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Apporteur").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_APPORTEURS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Historique — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Histo_PS").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PARTS_HISTORIQUE_MVT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Nouveau mouvement — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Mouvement_Part").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Contrôle parts — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Controle_Pars_Soc_Sur_DR").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Parts_Controle_Sur_DR\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Apports").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_APPORTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Récapitulatif — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_RecapApports").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_RecapApports\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Bons de livraison — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_BonLivraison").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_BON_LIVRAISON\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Virements — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Virements").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VIREMENTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_produit").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Stocks — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_stocks").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_STOCKS_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apport — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Apport").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Achat — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Achat").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Achat\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogement entrée — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Relogement_entree").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Relogement_Entree\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Historique — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_HistoriqueEntrees").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Génération d'apports — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_TransfertApport_Entree").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Liens internets — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_LiensInternets").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_lien_internet\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogement sortie — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Relogement_sortie").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Relogement_Sortie\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Vente/CF — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Vente").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Vente\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Manquant/Inventaire — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ManquantInventaire").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Inventaire\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Historique — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_HistoriqueSorties").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("FVL — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_FVL").click();
    await expect(page.locator("[data-ecran=\"FEN_HISTOVERSION\"]")).toBeVisible();
  });

  // Sans objet : Btn_Telemaintenance n'ouvre que FEN_jauge, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Télémaintenance — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Telemaintenance").click();
    // Ouvre FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Télémaintenance — règle Menu/Menu_TeamViewer/R1 : bTelecharge ET fFichierExiste(sFichier) ET PAS fSupprime(sFichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Telemaintenance").click();
    // Message calculé à l'origine : Le fichier : [sFichier] est en cours d'utilisation ! Veuillez le fermer avant de relancer la mise à jour.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Sans objet : Btn_apropos n'ouvre que Fen_A_Propos, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("A propos — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_apropos").click();
    // Ouvre Fen_A_Propos à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mettre à jour — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_maj").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Débogage — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Debug").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Affichage — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Affich").click();
    await expect(page.locator("[data-ecran=\"RestaureAffich\"]")).toBeVisible();
  });

  test("Transférer la base — cas nominal", { tag: ["@attend-L17"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_TransfertBase").click();
    await expect(page.locator("[data-ecran=\"Fen_TransfertBase\"]")).toBeVisible();
    // Dialogue attendu : info (à vérifier).
  });

  // Sans objet : Btn_SauvegardeRestauration n'ouvre que Fen_SauvegardeRestauration, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Sauvegardes/Restaurations — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_SauvegardeRestauration").click();
    // Ouvre Fen_SauvegardeRestauration à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("D.R.M — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DRM").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_DRM_Edition\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dépôt de D.R.M — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DRM_Depot").click();
    await expect(page.locator("[data-ecran=\"Fen_DRMDepot\"]")).toBeVisible();
  });

  test("Distillation — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Distillation").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Distillation\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Repasse — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Repasse").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Repasse\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dilution alcoolique — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Dilution_Alcoolique").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Dilution_Alcoolique\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Embouteillage — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Embouteillage").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Embouteillage\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Régularisation — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Regularisation").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Operation_Regularisation\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Historique — cas nominal (4)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_HistoriqueProduction").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Fenêtre test — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Test").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_test\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Textes courriers — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Texte_Courrier").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TEXTE_COURRIER\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Envois de courriels — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Courriels").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_EMAILING_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Clients — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Clients").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CLIENTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Fournisseurs — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fournisseur").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FOURNISSEURS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Transporteurs — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Transporteur").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TRANSPORTEURS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Sites apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_SiteDistillerie").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Recettes douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_RecetteDouane").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VITI_RECETTES_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Services de viticultures — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ServiceViticulture").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VITI_SERVICES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Courtiers — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Courtiers").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_COURTIERS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Sous entrepositaires — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_SousEntrepositaire").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SOUS_ENTREPOSITAIRES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Journal — cas nominal (2)", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_JNL_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal — règle Etats/Lance_Edition/R1 : PAS (sReference = \"EN_OP_001\") ET PAS (sReference = \"EN_OP_002\") ET PAS (sReference = \"EN_OP_003\") ET PAS (sReference = \"PD_OP_001\") ET PAS (sReference = \"PD_OP_002\") ET PAS (sReference = \"PD_OP_003\") ET PAS (sReference = \"PD_OP_004\") ET PAS (sReference = \"PD_OP_005\") ET PAS (sReference = \"SO_OP_001\") ET PAS (sReference = \"SO_OP_002\") ET PAS (sReference = \"SO_OP_003\") ET PAS (sReference = \"AP-TR-001\") ET bApercu ET maSelection_etat:sSelectionSQLTotale <> \"\" ET maSelection_etat:bEtatFichier ET HFiltre(maSelection_etat:sTable, maSelection_etat:sSelectionSQLTotale) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Remplir_Selection_Impression/R1 : PAS (bOk)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Référence : [sReference] inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Controle_MDP_Utilisateur_RGPD/R1 : Variables.bRGP_ACTIF _ET_ Composant_RGPD.Renvoi_Protection_Active(sValEdition) ET PAS Composant_RGPD.Demande_Saisie_MDP_Utilisateur(SOCIETE.Raison_sociale, sMDP_ADMIN_Crypte)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R1 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET Dialogue(\"Confirmez-vous le passage de %1 préfactures en factures ? Total H.T= %2 € Total T.V.A= %3 € Total T.T.C= %4 €\", nTotal, NumériqueVersChaîne(mTotal_HT, \",2fS\"), NumériqueVersChaîne(mTotal_TVA, \",2fS\"), NumériqueVersChaîne(mTotal_TTC, \",2fS\")) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Confirmez-vous le passage de [nTotal] préfactures en factures ? Total H.T= [NumériqueVersChaîne(mTotal_HT, ",2fS")] € Total T.V.A= [NumériqueVersChaîne(mTotal_TVA, ",2fS")] € Total T.T.C= [NumériqueVersChaîne(mTotal_TTC, ",2fS")] €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R2 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:nNiveau = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] [tabCl_Prefacture_Entete[nIndex]:maGestionFeux:tabElements[nCompteur]:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R3 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET tabCl_Prefacture_Entete[nIndex]:maGestionFeux:Controle_Feux(Vrai) ET tabCl_Prefacture_Entete[nIndex]:Est_Facture()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Préfacture N ° [tabCl_Prefacture_Entete[nIndex]:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R4 : sReference = \"CO-FA-02\" ET HNbEnr(Req_PREFACTURES_ENTETES) > 0 ET PAS (MonRejet:Get_Nombre_Rejets() = 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_CasParticulier_ApresSelection/R5 : sReference = \"CO-FA-02\" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).first()).toBeVisible();
  });

  test("Journal — règle Utilitaires/Verifications_Adresse_Email/R2 : PAS (fic_VerifAdresses_Email:Get_Valeur_Rubrique(sChampEmailLocal) ~~ \"\") _ET_ EmailVérifieAdresse(sValeurAVerifier) <> emailAdresseValide ET nTypeSortie = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [sLibelle] E-Mail : [sValeurAVerifier].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Gestion_FeuxTricolores/Controle_Feux/R1 : :Donne_CouleurAAfficher() = 1 ET PAS bSilencieuxSurOrange ET PAS (OuiNon(\"Il y a des avertissements.\" + RC + \"Valider ?\") = Oui)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_Individuelle_PDF/R1 : SelectionRecue:Est_Envoie_Email() ET fRépertoireExiste(sRepertoire) ET PAS fRepSupprime(sRepertoire, frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire] est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_Individuelle_PDF/R2 : SelectionRecue:Est_Envoie_Email() ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire] échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_Individuelle_PDF/R3 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET fRépertoireExiste(sRepertoire + \"_SM\") ET PAS fRepSupprime(sRepertoire + \"_SM\", frRécursif)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : Le répertoire : [sRepertoire]_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Lance_Edition_Individuelle_PDF/R4 : Composant_Parametres.Parametre_Lit(\"Dossier[Préférences]\", \"GenPDFAussiPourSansMail\") ET sRepertoire <> \"\" ET PAS fRepCrée(sRepertoire + \"_SM\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [sModule] Création du répertoire : [sRepertoire]_SM échouée ! [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Traite_EditionIndividuellePDF/R1 : nTotalListe > 0 ET sTableMail DANS APPORTEURS..Nom ET SelectionRecue:Est_Envoie_Email() ET PAS (fOuvre(ComplèteRep(sRepertoireLocal) + \"Detail_Mailing.txt\", foLectureEcriture + foCréation) <> -1)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [sModule] Création du fichier détail de mailing échoué [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle Etats/Traite_EditionIndividuellePDF/R2 : nTotalListe > 0 ET SelectionRecue:bEtatFichier ET HFiltre(SelectionRecue:sTable, sFiltreIndividuel) = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_JNL_PS").click();
    // Message calculé à l'origine : [HErreur].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Balance — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_BALANCE_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Grand livre — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_GL_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Fiche individuelle — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_FI_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de présence — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_ListePresence_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Convocation — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Convocation_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Ajustement parts — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Ajustement").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Export AG — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ExportDC3").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Parts_Export_AG\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Imports apports — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_apports_imports").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("E. N. Marcs — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriENM").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("E. N. Lies — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriENLies").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("E.M.O. Vins — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriEMOvin").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Préfactures — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Prefacture").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Factures — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Facture").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PREFACTURES_ENTETES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Extractions comptables — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ExtractionComptable").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_EXPORTS_COMPTABLES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Contrats — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Contrats").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CONTRAT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Export DC-2 — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_ExportDC2").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Export DC-2 — règle Menu/Menu_ExportContratDC2/R1 : hnbenr(Req_Contrat_ExportDC2) <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    await expect(page.getByText("Aucun enregistrement sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Export DC-2 — règle Menu/Menu_ExportContratDC2/R2 : maSelection:Valeur_Combo(1) > 0 ET HLitRecherche(SITES_DISTILLERIES, IDSITES_DISTILLERIES, maSelection:Valeur_Combo(1)) ET SITES_DISTILLERIES.IDSITES_DISTILLERIES = maSelection:Valeur_Combo(1) ET (SansEspace(SITES_DISTILLERIES.CodeFRAgrimer) = \"\" OU SansEspace(SITES_DISTILLERIES.NUM_SIRET) = \"\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    await expect(page.getByText("Export Contrat au format DC-2 Le site de distillerie sélectionné ne comporte pas de code FranceAgrimer ou de n° de SIRET.", { exact: false }).first()).toBeVisible();
  });

  test("Export DC-2 — règle Menu/Menu_ExportContratDC2/R3 : maSelection:Valeur_Combo(1) > 0 ET PAS (HLitRecherche(SITES_DISTILLERIES, IDSITES_DISTILLERIES, maSelection:Valeur_Combo(1)) ET SITES_DISTILLERIES.IDSITES_DISTILLERIES = maSelection:Valeur_Combo(1))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    await expect(page.getByText("Export Contrat au format DC-2 Le site de distillerie sélectionné est inconnu.", { exact: false }).first()).toBeVisible();
  });

  test("Export DC-2 — règle Menu/Menu_ExportContratDC2/R4 : PAS (maSelection:Valeur_Combo(1) > 0) ET (SansEspace(SOCIETE.NoONIVINS) = \"\" OU SansEspace(SOCIETE.RC_SIRET) = \"\")", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    await expect(page.getByText("Export Contrat au format DC-2 Les paramètres de la société ne comporte pas de code FranceAgrimer ou de n° de SIRET.", { exact: false }).first()).toBeVisible();
  });

  test("Export DC-2 — règle Menu/Menu_ExportContratDC2/R5 : PAS xlsSauve(MaFeuille, NomFichierXLS)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    // Message calculé à l'origine : Export Contrat au format DC-2 [ErreurInfo].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle Ecrans/Affiche_Menu_Par_Module/R1 : nID_Module < 0 OU nID_Module > 5", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    // Message calculé à l'origine : N° de module [nID_Module] incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle Gestion_Granit/Ouvrir_Application/R1 : Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__OuvrirUneApplication(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Btn_ExportDC2").click();
    // Message calculé à l'origine : Abandon du programme [CMP_Securite.S__RaisonEchec()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle Gestion_Granit/Ouvrir_Application/R2 : Gestion_Granit.bGranitActif ET PAS CMP_Securite.S__UserLogin()", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    await ecran.getByTestId("Btn_ExportDC2").click();
    await expect(page.getByText("Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence", { exact: false }).first()).toBeVisible();
  });

  test("Transfert — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_TransfertApport").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_APPORT_TRANSFERT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Génération d'apports — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_TransfertApport1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Generation_Operation_Apport_sur_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Distil. de crise — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriCrise").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("D.P.L.C. — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriDPLC").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Contrats divers — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ListeEtatsFrAgriDivers").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ETAT_FRAGRIMER_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Saisie DR/SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DR_SV8_SAISIE_MASSE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("DR — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_DE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_DECLARATION_RECOLTE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Volumes SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Volumes_SV8").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SV8_VOLUME\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_COLLECTE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_BASE_PAIEMENT_COLLECTE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Saisie Collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_COLLECTE_SAISIE_MASSE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"TABLE_BASE_PAIEMENT_COLLECTE_SAISIE_MASSE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apurement SV8 — cas nominal", { tag: ["@attend-L10", "@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ApurementSV8").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
  });

  test("Apurement SV8 — règle Menu/Menu_ApurementSV8/R1 : FenEtat(\"Fen_ApurementSV8\") = Inexistant ET (Composant_Parametres.Parametre_Lit(\"Apports[ApurementSV8]\", \"TypeApport\") <= 0 _OU_ PAS HLitRecherchePremier(APPORT_TYPE, IDAPPORT_TYPE, nIdTypeApportSV8))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_ApurementSV8").click();
    await expect(page.getByText("Le type d'apport associé au SV8 n'est pas correctement paramétré (Voir apports / Paramètres / Paramètres apurement SV8)", { exact: false }).first()).toBeVisible();
  });

  test("Modification mot de passe administrateur — cas nominal", { tag: ["@attend-L19", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_RGPD_Modif_MDP_ADMIN").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Fen_Modif_MDP_DPO à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Génération mot de passe utilisateur — cas nominal", { tag: ["@attend-L19", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_RGPD_MDP_USER").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Fen_Generation_MDP_Utilisateur à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mode administrateur — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_RGPD_Admin").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Fen_Validation_Admin à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Paramètres — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_ParamètresRGPD").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Fen_Validation_Admin à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre Fen_Parametrage_Export_Edition à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Export sorties — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Sorties_Export").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Export_Sorties\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Préférences — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Préférences").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Préférences — règle Composant_Parametres/Ouvre_Fenetre_Parametres/R1 : sCleFiltre <> \"\" ET sFamilleFiltre = \"\"", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Préférences").click();
    await expect(page.getByText("La familleFiltre est obligatoire si une CleFiltre est définie", { exact: false }).first()).toBeVisible();
  });

  test("Préférences — règle Composant_Parametres/Ouvre_Fenetre_Parametres/R2 : PAS (sCleFiltre <> \"\" ET sFamilleFiltre = \"\") ET sCleFiltre <> \"\" ET sFamilleFiltre <> \"\" ET PAS (Composant_Parametres.Parametre_Renvoie_Parametre_Existe(sFamilleFiltre, sCleFiltre))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Préférences").click();
    // Message calculé à l'origine : Famille : [sFamilleFiltre] Clé : [sCleFiltre] Paramètre inexistant !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Options — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_Options").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
  });

  test("Banques — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Banques").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_BANQUES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Mise à jour de la licence en ligne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mise_à_jour_de_la_licence_en_ligne").click();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Mise à jour de la licence en ligne — règle Gestion_Granit/Mise_A_Jour_Licence/R1 : bEnligne ET CMP_Securite.SP_Synchro_Client() ET PAS CMP_Securite.S__CONTROLE_SECURITE(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Mise_à_jour_de_la_licence_en_ligne").click();
    // Message calculé à l'origine : Abandon du programme [CMP_Securite.S__RaisonEchec()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Mise à jour de la licence en ligne — règle Gestion_Granit/Mise_A_Jour_Licence/R2 : PAS (bEnligne) ET CMP_Securite.SP_SynchroFichier(sNumICS) ET PAS CMP_Securite.S__CONTROLE_SECURITE(LaRaisonSociale, CodeApplication, NumeroDeVersion, DateVersion)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Mise_à_jour_de_la_licence_en_ligne").click();
    // Message calculé à l'origine : Abandon du programme [CMP_Securite.S__RaisonEchec()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Mise à jour de la licence par fichier — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mise_à_jour_de_la_licence_par_fichier").click();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Réindexation n'ouvre que FEN_Reindexe, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Réindexation — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Réindexation").click();
    // Ouvre FEN_Reindexe à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Cascade — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Cascade").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Mosaïque horizontale — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mosaïque_horizontale").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Mosaïque verticale — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mosaïque_verticale").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réorganiser les icônes — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Réorganiser_les_icones").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Icônise tout — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Iconise_tout").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Restaure tout — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Restaure_tout").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer tout — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Fermer_tout").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer le changement de logo — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("OPT_ChangementLogo").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Corriger les caractères anormaux — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Menu_Corriger_les_caracteres_anormaux_OUT").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification sTable.
  });

  // Sans objet : Mise_à_jour_des_libellés n'ouvre que Composant_Jauge.FEN_jauge, FEN_jauge_Libre, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Mise à jour des libellés — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mise_à_jour_des_libellés").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Mise à jour des libellés — règle Fen_Principale/Mise_a_jour_des_libelles.Selection-de-l-option-de-menu/R1 : Dialogue(\"Confirmez vous la mise à jour des libellés ?\") = 2", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mise_à_jour_des_libellés").click();
    await expect(page.getByText("Confirmez vous la mise à jour des libellés ?", { exact: false }).first()).toBeVisible();
  });

  test("Contrôle de l'intégrité référentielle — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Controle_de_l_intégrité_référentielle").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification sTable.
  });

  test("Contrôle et correction l'intégrité référentielle — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Controle_Correction_de_l_intégrité_référentielle").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : suppression :sTableUtilisee.
    // Écriture attendue : modification :sTableUtilisee.
    await expect(ecran.first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle BDD/Correction_Integrite_Referentielle/R2 : PAS bDetailOperations ET nNbSuppressionEffectives > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Controle_Correction_de_l_intégrité_référentielle").click();
    // Message calculé à l'origine : [sTable] : [nNbSuppressionEffectives] enregistrements supprimés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle BDD/Correction_Integrite_Referentielle/R3 : PAS bDetailOperations ET nNbSuppressionImpossibles > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Controle_Correction_de_l_intégrité_référentielle").click();
    // Message calculé à l'origine : [sTable] : [nNbSuppressionImpossibles] enregistrements n'ont pas pu être supprimés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle Ecrans/Message_OperationNonReengageable/R1 : Dialogue(\"Nous vous rappelons que %1 est une opération délicate non réengageable. Nous vous conseillons fortement d'effectuer une sauvegarde de vos données avant.\", SlibelleOperation) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Controle_Correction_de_l_intégrité_référentielle").click();
    // Message calculé à l'origine : Nous vous rappelons que [SlibelleOperation] est une opération délicate non réengageable. Nous vous conseillons fortement d'effectuer une sauvegarde de vos données avant..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Sans objet : Export_des_fichiers_de_contrôles n'ouvre que FEN_jauge, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Export des fichiers de contrôles — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Export_des_fichiers_de_contrôles").click();
    // Ouvre FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever l'intégrité Référentielle — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Enlever_l_intégrité_Référentielle").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Remettre l'intégrité référentielle — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Remettre_l_intégrité_référentielle").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Liens Internet — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Liens_Internet").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_lien_internet\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Purger le journal de bord — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Purger_le_journal_de_bord").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : suppression JOURNAL_DE_BORD.
  });

  test("Utilisation interne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Utilisation_interne").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer le volet Debug — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Activer_le_volet_Debug").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Sites apporteurs — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_SITES_DISTILLERIES").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Sous entrepositaires — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_SousEntrepositaires1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SOUS_ENTREPOSITAIRES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Types de droits — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_TYPES_DROITS1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TYPES_DROITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles de produits douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Familles_de_produits_douanes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FAMILLES_PRODUITS_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_ProduitsDouanes1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles de produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_FamillesProduits1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FAMILLES_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits_de_paiement2").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_PAIEMENT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Unités de stockages — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Menu_UnitésStockages1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_UNITES_STOCKAGES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Nomenclature CEE — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Nomenclature_CEE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_NOMENCLATURE_CEE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Zones viticoles — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Zones_viticoles1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Bouton1").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("BtnCroix — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnCroix").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Clic droit->Lister les fenêtres ouvertes Clic Gauche ou flèche>Gestion de l'affichage des fenêtres — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnMenuFenetresMDI").click();
    await expect(page.locator("[data-ecran=\"PopupFenMDI\"]")).toBeVisible();
  });

  test("Liste des sites apporteurs — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Liste_des_sites_de_distillations").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Recettes des douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Recettes_des_douanes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VITI_RECETTES_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Services de viticultures — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Services_de_viticultures").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VITI_SERVICES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Communes de déclaration — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Communes_de_déclaration").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_VITI_COMMUNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Zones viticoles — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Zones_viticoles").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits_SV9").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SV8_PRODUIT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Types d'apporteur — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Types_d_apporteur").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TYPE_APPORTEUR\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Modes de règlement — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Mode_de_règlement").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_MODE_REGLEMENT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Secteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Secteurs").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_SECTEUR\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Racines comptables — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Racines_comptables").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_RACINE_COMPTABLE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Distilleries apporteuses — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Distilleries_apporteuses").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_DISTILLERIE_APPORTEUSE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dépôts — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dépôts").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_DEPOTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Transporteurs — cas nominal (2)", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Transporteurs").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TRANSPORTEURS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Courtiers — cas nominal (2)", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("COURTIERS").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_COURTIERS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Fonctions des contacts — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Fonctions_des_contacts").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CONTACT_FONCTION\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Contacts — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Contacts").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("RIB/IBAN — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("RIB_IBAN").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CCCAVET4\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Pays — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Pays").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"TABLE_PAYS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Paramètres SV8/DR — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres_SV8_DR").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Compléments — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Compléments").click();
    await expect(page.locator("[data-ecran=\"Fen_Complements\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
  });

  test("Compteurs alcooliques — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Compteurs_alcooliques").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_COMPTEURS_ALCOOL\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Cuves — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Cuves").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_CUVES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Paramètres — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres_Production").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Recalcul des stocks — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Recalcul_des_stocks").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Recalcul des stocks — règle Gestion_Stocks/Recalcule_Stocks/R1 : bSilencieux = Faux ET Dialogue(\"Confirmez-vous le recalcul des stocks au : %1\", DateHeure_Vers_Chaine(sDateHeure, \"JJ/MM/AAAA\", \"HH:MM:SS\")) = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Recalcul_des_stocks").click();
    // Message calculé à l'origine : Confirmez-vous le recalcul des stocks au : [DateHeure_Vers_Chaine(sDateHeure, "JJ/MM/AAAA", "HH:MM:SS")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Toutes les opérations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Toutes_les_opérations").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apports — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apports").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Achats — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Achats").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements entrée — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_entrée").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Distillations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Distillations").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Repasses — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Repasses").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dilutions alcooliques — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dilutions_alcooliques").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Embouteillages — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Embouteillages").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Régularisations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Régularisations").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements sortie — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_sorties").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ventes/CF — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ventes_CF").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Manquants/Inventaires — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Manquants_Inventaires").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apports — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apports").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Achats — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Achats").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements entrée — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_entrée").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Distillations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Distillations").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Repasses — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Repasses").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dilutions alcooliques — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dilutions_alcooliques").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Embouteillages — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Embouteillages").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Régularisations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Régularisations").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements sortie — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_sorties").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ventes/CF — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ventes_CF").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Manquants/Inventaires — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Manquants_Inventaires").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Apports — cas nominal (4)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apports1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Achats — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Achats1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements entrée — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_entrée1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Distillations — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Distillations1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Repasses — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Repasses1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Dilutions alcooliques — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dilutions_alcooliques1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Embouteillages — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Embouteillages1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Régularisations — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Régularisations1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Relogements sortie — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Relogements_sortie").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ventes/CF — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Ventes_CF1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Manquants/Inventaires — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Manquants_Inventaires1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Zones viticoles — cas nominal (3)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_zoneViti").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_ZONE_VITICOLE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Types de vin — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Types_vin").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TYPEVIN\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_contratFamille").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_APPORT_FAMILLE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Types d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Types_d_apport").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_APPORT_TYPE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles de produits douanes — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Familles_de_produits_douanes2").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FAMILLES_PRODUITS_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits douanes — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits_douanes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_DOUANES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles de produits — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Familles_de_produits").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FAMILLES_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits de paiement — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits_de_paiement1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_PAIEMENT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Paramètres apports — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres_apports").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Compléments — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Compléments1").click();
    await expect(page.locator("[data-ecran=\"Fen_Complements\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
  });

  test("Importation Apporteurs Excel — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_Excel").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Apporteurs\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation Contacts Excel — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_Contacts_Excel").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Contacts\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation MultiVin — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Import_Multivin").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_MultiVin\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation UCVA — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("importation_UCVA").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_UCVA\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation Douence — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("importation_DOUENCE").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_DOUENCE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation Violes — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_Violes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_VIOLES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation des IBAN — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Importation_des_IBAN").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : modification CCCAVET4.
  });

  test("Importation des IBAN — règle Menu/Menu_Import_IBAN/R1 : fOuvre(sCheminDest, foCréationSiInexistant + foLectureEcriture) = -1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_des_IBAN").click();
    // Message calculé à l'origine : Import IBAN [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importation des IBAN — règle Menu/Menu_Import_IBAN/R2 : PAS (HLitRecherchePremier(CCCAVET4, IDCCCAVET4, nIdRib))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_des_IBAN").click();
    // Message calculé à l'origine : Modalité de paiement id [nIdRib] introuvable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("importation_Nom_Nom_exploitation_avec_civilité_UCVA").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification APPORTEURS.
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — règle Menu/Menu_Import_Nom_Avec_Civilite_UCVA/R1 : fOuvre(sCheminDest, foCréationSiInexistant + foLectureEcriture) = -1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("importation_Nom_Nom_exploitation_avec_civilité_UCVA").click();
    // Message calculé à l'origine : Importation Nom/Nom exploitation AVEC civilité UCVA [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — règle Menu/Menu_Import_Nom_Avec_Civilite_UCVA/R2 : SansEspace(sNom) <> \"\" ET ExtraitChaîne(sLigne, 52, \";\") <> eot ET PAS (HLitRecherchePremier(APPORTEURS, CODE_APPORTEUR, sCode_apporteur, hBlocageEcriture))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("importation_Nom_Nom_exploitation_avec_civilité_UCVA").click();
    // Message calculé à l'origine : Apporteur Code : [sCode_apporteur] Nom : [sNom] introuvable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importation des collectes — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Importation_des_collectes").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Collecte\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Libellé des mouvements — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Libellé_des_mouvements").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PARTS_LIBELLE_MVT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Types de parts sociales — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Types_de_parts_sociales").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PARTS_TYPES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Codes mouvements — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Codes_mouvements").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PARTS_CODEMVT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Arrêté des parts sociales — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Arrêté_des_parts_sociales").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification PARTS_HISTORIQUE_MVT.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Arrêté des parts sociales — règle Gestion_Parts_Sociales/Arrete_Parts_Sociales/R1 : Dialogue(\"Confirmez-vous l'arrêté des mouvements de parts sociales en date du : %1 ?\", DateVersChaîne(dDate, \"JJ/MM/AAAA\") + \" (\" + DateVersChaîne(dDate, \"Jjjj JJ Mmmm AAAA\") + \")\") = 2", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Arrêté_des_parts_sociales").click();
    // Message calculé à l'origine : Confirmez-vous l'arrêté des mouvements de parts sociales en date du : [DateVersChaîne(dDate, "JJ/MM/AAAA") + " (" + DateVersChaîne(dDate, "Jjjj JJ Mmmm AAAA") + ")"] ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Arrêté des parts sociales — règle Gestion_Parts_Sociales/Arrete_Parts_Sociales/R2 : sDateDernierArrete >= dDate ET OuiNon(Non, \"Le dernier arrété des parts en date du : \" + DateVersChaîne(sDateDernierArrete) + \" est postérieur à la date selectionnée.\", \"Confirmez-vous l'arrété des parts au \" + DateVersChaîne(dDate)) = Faux", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    // DATE laissé vide : la règle doit se déclencher.
    await ecran.getByTestId("Arrêté_des_parts_sociales").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Le dernier arrété des parts en date du : [DateVersChaîne(sDateDernierArrete)] est postérieur à la date selectionnée. Confirmez-vous l'arrété des parts au [DateVersChaîne(dDate)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sortir — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BOUTON0").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Liste simplifiée — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_simplifiée").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste complète — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_complète").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Fiche — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Fiche").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Courrier — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Courrier").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apporteurs non apporteur de Marc — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Apporteurs_non_apporteur_de_Marc").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste des bouilleurs — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_des_bouilleurs").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Relance Prestations Viniques Non Soldées — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Relance_pvns").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("SV8 manquant — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("SV8_manquant").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Attestation exonération TVA — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Attestation_exonération_TVA").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Document Unique Récapitulatif — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Document_Unique_Recapitulatif").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Paramétrage — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_ParamImport").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_MODELE_IMPORTAPPORT_ENTETE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation des apports — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_importApprot").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Importation Winstar — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Importation_Winstar").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Import_Apport\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Journal des apports par produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("journal_des_apports_par_produit").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports par type de produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Journal_des_apports_par_type_de_produit").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports supprimés par produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Journal_des_apports_supprimés_par_produit").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports supprimés par type de produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Journal_des_apports_supprimés_par_type_de_produit").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports par transporteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Journal_des_apports_par_transporteur").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Relevé des apports par apporteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Relevé_des_apports_par_apporteur").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apports par distillerie apporteuse — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Apports_par_distillerie_apporteuse").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Répartitions Groupement/Cave — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Répartitions_Groupement_Cave").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Déclaration d'apport — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Déclaration_d_apport").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Feuille d’entrepôt — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Feuille_d_entrepot").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Répartitions cave-groupement — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Repartition").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_RepartitionCaveGroupement\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Création/Modification d'une requête — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Création_Modification_d_une_requête").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Création/Modification d'une édition — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Création_Modification_d_une_édition").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Lancement d'une édition personnalisée — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Lancement_d_une_édition_personnalisée").click();
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Taux de TVA — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Taux_de_TVA").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TVA_TAUX\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Familles produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Familles_produits_de_paiement").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_FAMILLES_PRODUITS_PAIEMENT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Produits de paiement — cas nominal (3)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Produits_de_paiement").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_PRODUITS_PAIEMENT\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Paramètres — cas nominal (3)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Calcul automatique de la collecte — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").last();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Calcul_automatique_de_la_collecte").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
  });

  test("Calcul automatique de la collecte — règle Surcharge_WL/HEnregistre/R1 : HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Calcul_automatique_de_la_collecte").click();
    // Message calculé à l'origine : [22].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Recalcul du rendement kg/hl de la DR — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Recalcul_du_rendement_kg_hl_de_la_DR").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification DECLARATION_RECOLTE.
  });

  test("Recalcul du rendement kg/hl de la DR — règle Gestion_Apporteurs/RecalculRendement_kg_hl_DR/R1 : ouinon(oui, \"Confirmez-vous le recalcul du rendement kg/hl de la DR ?\") = non", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Recalcul_du_rendement_kg_hl_de_la_DR").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Recalcul de la date de fin d'engagement — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Recalcul_date_d_engagement").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification APPORTEURS.
  });

  test("Génération des préfactures de collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Génération_des_préfactures_de_collecte").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Génération des préfactures d'apport — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Génération_des_préfactures_d_apport").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_Generation_Prefactures\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Edition des préfactures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_des_préfactures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Edition des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Edition_des_factures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Réédition des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Réédition_des_factures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Récapitulatif de pointage des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Recap_pointage_des_factures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  // Détail_pointage_des_factures est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Détail de pointage des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Détail_pointage_des_factures").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de virement (annexe 4) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_de_virement_annexe_4").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de virement-Avec les quantités (annexe 4) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_de_virement_annexe_5").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de pointage des virements — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_de_pointage_des_règlements").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apurement SV8 — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres_apurement_SV9").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Types d'alcool — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_Typealcool").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_TYPE_ALCOOL\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Paramètres — cas nominal (4)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres1").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Etat Nominatif des Marcs — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_Nominatif_des_Marcs").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat Nominatif des Lies — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_Nominatif_des_Lies").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mises en œuvre Vins — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mises_en_oeuvres_Vins").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Information producteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Information_producteur").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Information producteur (Lettre) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Information_producteur_lettre").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Distillation de crise — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Distillation_de_crise").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mise en œuvre D.P.L.C. — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mise_en_œuvre_D_P_L_C").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mise en œuvre : contrats divers — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mise_en_oeuvre_contrats_divers").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste des éditions FranceAgriMer — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Liste_des_annexes").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat Nominatif des Marcs — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_Nominatif_des_Marcs1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat Nominatif des Marcs — règle Menu/Menu_ExportAnnexe/R1 : ficEtatFrAgrimer_MenuExport:CHERCHE(maSelection:sSelectionSQLTotale) <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Etat_Nominatif_des_Marcs1").click();
    await expect(page.getByText("Aucun enregistrement sélectionné", { exact: false }).first()).toBeVisible();
  });

  test("Etat Nominatif des Marcs — règle Gestion_EtatsFranceAgrimer/ExportAnnexe_ENM_ENL/R1 : fouvre(ComplèteRep(sChemin) + sNomFichier + \".txt\", foAnsi + foCréation) = -1", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Etat_Nominatif_des_Marcs1").click();
    // Message calculé à l'origine : Export France AgriMer [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Etat Nominatif des Lies — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_Nominatif_des_Lies1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mises en œuvre Vins — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mises_en_oeuvres_Vins1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Distillation de crise — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Distillation_de_crise1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mise en œuvre D.P.L.C. — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mise_en_œuvre_D_P_L_C1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mise en œuvre : contrats divers — cas nominal (2)", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Etat_de_mise_en_oeuvre_contrats_divers1").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Apurement — cas nominal", { tag: ["@attend-L20", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Apurement").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Apurement — règle Gestion_EtatsFranceAgrimer/Export_Apurement/R1 : HNbEnr(REQ_ExportApurement) = 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apurement").click();
    await expect(page.getByText("Aucun enregistrement à exporter", { exact: false }).first()).toBeVisible();
  });

  test("Apurement — règle Gestion_EtatsFranceAgrimer/Export_Apurement/R2 : XMLDocument(sNomDocXML, sSourceXML) = Faux", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apurement").click();
    await expect(page.getByText("Le document n'a pas pu être créé.", { exact: false }).first()).toBeVisible();
  });

  test("Apurement — règle Gestion_EtatsFranceAgrimer/Export_Apurement/R3 : PAS fSauveTexte(sCheminComplet, sSourceXML)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Apurement").click();
    // Message calculé à l'origine : [ErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Paramètres Régie — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Paramètres_Régie").click();
    await expect(page.locator("[data-ecran=\"Fen_Parametrage\"]")).toBeVisible();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
  });

  test("Toutes les opérations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Toutes_les_opérations1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Table_OPERATIONS_LIGNES_SUPPRIMEES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Modification directe — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_ModifDirecte").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fen_AFFECTATION_DEGRE\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Appliquer des bonifications — cas nominal", { tag: ["@attend-L15", "@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Appliquer_des_bonifications").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"FEN_selection\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
  });

  test("Registre des entrées — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Registre_des_entrées").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Registre des sorties — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Registre_des_sorties").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  // Sans objet : Traitement_de_texte n'ouvre que Fen_TraitementTexte, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Traitement de texte — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Traitement_de_texte").click();
    // Ouvre Fen_TraitementTexte à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Tableur n'ouvre que Fen_tableur, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Tableur — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Tableur").click();
    // Ouvre Fen_Tableur à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Editeur_d_image n'ouvre que Fen_EditeurImage, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Editeur d'image — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Editeur_d_image").click();
    // Ouvre Fen_EditeurImage à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Lecteur_PDF n'ouvre que fen_pdf, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Lecteur PDF — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Lecteur_PDF").click();
    // Ouvre Fen_PDF à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Editeur_HTML n'ouvre que Fen_EditeurHTML, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Editeur HTML — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Editeur_HTML").click();
    // Ouvre Fen_EditeurHTML à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Editeur_HTML_pour_les_emails n'ouvre que Fen_EditeurHTML_MAIL, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Editeur HTML pour les emails — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Editeur_HTML_pour_les_emails").click();
    // Ouvre Fen_EditeurHTML_MAIL à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Editeur_de_diagramme n'ouvre que Fen_Diagramme, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Editeur de diagramme — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Editeur_de_diagramme").click();
    // Ouvre Fen_Diagramme à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Replier le volet latéral — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Replis").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Déplier le volet latéral — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Deplis").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Replier le volet supérieur — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Replis_haut").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Déplier le volet supérieur — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    // Cmb_SITE_DISTILLERIE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Cmb_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // SEL_SimuleReseau : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_FIC").isVisible()) await ecran.getByTestId("SAI_FIC").fill("Essai");
    if (await ecran.getByTestId("SAI_VersionCorrectifs").isVisible()) await ecran.getByTestId("SAI_VersionCorrectifs").fill("Essai");
    if (await ecran.getByTestId("SAI_RefEtatDebug").isVisible()) await ecran.getByTestId("SAI_RefEtatDebug").fill("Essai");
    if (await ecran.getByTestId("DATE").isVisible()) await ecran.getByTestId("DATE").fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Deplis_haut").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  // Sans objet : Option1 n'ouvre que Param_Notif_Windows, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Paramétrer la fréquence du contrôle des mises à jour — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Option1").click();
    // Ouvre Param_Notif_Windows à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Option1 n'ouvre que Param_Notif_Windows, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Paramétrer la fréquence du contrôle des mises à jour — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-ecran=\"Fen_Principale\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Colonne1").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Option1").click();
    // Ouvre Param_Notif_Windows à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });
});
