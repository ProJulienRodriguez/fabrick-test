import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_GestionUtilisateurs (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L12 — Utilisateurs et droits] FEN_GestionUtilisateurs (« Gestion des utilisateurs »)", () => {
  test("Gestion des groupes — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_GestionGroupes").click();
    await expect(page.locator("[data-ecran=\"FEN_GestionGroupes\"]")).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Nouvel utilisateur — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_NouveauUtilisateur").click();
    await expect(page.locator("[data-ecran=\"FEN_Utilisateur\"]")).toBeVisible();
  });

  test("Supprimer l'utilisateur — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_SupprimerUtilisateur").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : suppression Utilisateur.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle Utilisateur/Supprimer/R1 : EstConnecte(:Login)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_SupprimerUtilisateur").click();
    await expect(page.getByText("L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté.", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle ComposantUtilisateur/ListeUtilisateursConnectes/R1 : PAS gbInitialise", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_SupprimerUtilisateur").click();
    await expect(page.getByText("Le composant GPW n'a pas été initialisé avec InitialisationComposant(...)", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer l'utilisateur — règle FonctionsInternes/InitialiseConnexion/R2 : (con..BaseDeDonnées <> \"\" OU con..Provider = hAccèsHF7) ET PAS HChangeConnexion(\"*\", con)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionUtilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("Utilisateur").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_SupprimerUtilisateur").click();
    // Message calculé à l'origine : Echec d'initialisation du composant GWP : Impossible de changer la connexion courante.[HErreurInfo()].
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
