import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_Utilisateur (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L12 — Utilisateurs et droits] FEN_Utilisateur (« Création/Modification d'un utilisateur »)", () => {
  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Annuler").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Créer — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    // COMBO_Groupe : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Créer").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : création Utilisateur.
    // Écriture attendue : suppression Utilisateur.
    // Écriture attendue : suppression Groupe.
  });

  // La règle se déclenche quand l'écriture InstUtilisateur:EnregistreNouveau échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Créer — règle FEN_Utilisateur/BTN_Creer.Clic/R1 : VerifierChamp() ET C_Groupe::Charger(COMBO_Groupe) <> Null ET PAS (InstUtilisateur:EnregistreNouveau(gsProvider))", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — règle FEN_Utilisateur/VerifierChamp/R1 : PAS VérifieExpressionRégulière(SAI_Login, \"[a-zA-Z0-9]{4,20}\")", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    // Valeur refusée par l'expression régulière d'origine : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai !?");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — règle FEN_Utilisateur/VerifierChamp/R2 : PAS VérifieExpressionRégulière(SAI_Password, \"[a-zA-Z0-9]{0,20}\")", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    // Valeur refusée par l'expression régulière d'origine : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai !?");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — règle FEN_Utilisateur/VerifierChamp/R3 : SAI_Password <> SAI_Password2", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    // Valeur différente du champ comparé : la règle doit se déclencher.
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Autre");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("La confirmation du mot de passe est erronée.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — règle FEN_Utilisateur/VerifierChamp/R4 : COMBO_Groupe = \"\"", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    // COMBO_Groupe laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Créer").click();
    // Message calculé à l'origine : [ChaîneConstruit("Veuillez choisir le groupe d'utilisateurs auquel appartiendra %1.", SAI_Login)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Créer — règle Groupe/Supprimer/R1 : HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — règle Utilisateur/MySQLNouveau/R3 : P_Provider = hAccèsHFClientServeur ET HAjouteUtilisateur(con) = Faux", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByTestId("BTN_Créer").click();
    // Message calculé à l'origine : Problème à la création d'un utilisateur MySQL : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    // COMBO_Groupe : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Modifier").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : modification Utilisateur.
  });

  // La règle se déclenche quand l'écriture InstUtilisateur:EnregistreModifications échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Modifier — règle FEN_Utilisateur/BTN_Modifier.Clic/R1 : VerifierChamp() ET C_Groupe::Charger(COMBO_Groupe) <> Null ET PAS (InstUtilisateur:EnregistreModifications(gsProvider))", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]").getByTestId("BTN_NouveauUtilisateur").click();
    const ecran = page.locator("[data-ecran=\"FEN_Utilisateur\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByTestId("SAI_Login").isVisible()) await ecran.getByTestId("SAI_Login").fill("Essai");
    if (await ecran.getByTestId("SAI_Password").isVisible()) await ecran.getByTestId("SAI_Password").fill("Essai");
    if (await ecran.getByTestId("SAI_Password2").isVisible()) await ecran.getByTestId("SAI_Password2").fill("Essai");
    if (await ecran.getByTestId("SAI_Nom").isVisible()) await ecran.getByTestId("SAI_Nom").fill("Essai");
    if (await ecran.getByTestId("SAI_Prénom").isVisible()) await ecran.getByTestId("SAI_Prénom").fill("Essai");
    {
      const choix = ecran.getByTestId("COMBO_Groupe").locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByTestId("COMBO_Groupe").selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByTestId("INT_Superviseur").isVisible()) await ecran.getByTestId("INT_Superviseur").check();
    await ecran.getByTestId("BTN_Modifier").click();
    // Message calculé à l'origine : Erreur lors de la modification de l'utilisateur : [HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
