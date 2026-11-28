import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_GestionGroupes (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L12 — Utilisateurs et droits] FEN_GestionGroupes (« Gestion des groupes d'utilisateurs »)", () => {
  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Fermer").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Modifier — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_MODIF_Droits").isVisible()) await ecran.getByTestId("INT_MODIF_Droits").check();
    if (await ecran.getByTestId("INT_CREER_Droits").isVisible()) await ecran.getByTestId("INT_CREER_Droits").check();
    if (await ecran.getByTestId("SAI_CodeGroupe").isVisible()) await ecran.getByTestId("SAI_CodeGroupe").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Modifier").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification Groupe.
    // Écriture attendue : modification Utilisateur.
  });

  // La règle se déclenche quand l'écriture HModifie échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Modifier — règle Groupe/EnregistreModifications/R1 : :CodeGroupe <> \"\" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) ET PAS (HModifie(Groupe))", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Modifier").click();
    await expect(page.getByText("Echec de la mise a jour du groupe d'utilisateur.", { exact: false }).first()).toBeVisible();
  });

  test("Supprimer — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_MODIF_Droits").isVisible()) await ecran.getByTestId("INT_MODIF_Droits").check();
    if (await ecran.getByTestId("INT_CREER_Droits").isVisible()) await ecran.getByTestId("INT_CREER_Droits").check();
    if (await ecran.getByTestId("SAI_CodeGroupe").isVisible()) await ecran.getByTestId("SAI_CodeGroupe").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Supprimer").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : suppression Groupe.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer — règle Groupe/Supprimer/R1 : HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Supprimer").click();
    await expect(page.getByText("Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci.", { exact: false }).first()).toBeVisible();
  });

  test("Créer — cas nominal", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    // SEL_Action : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("INT_MODIF_Droits").isVisible()) await ecran.getByTestId("INT_MODIF_Droits").check();
    if (await ecran.getByTestId("INT_CREER_Droits").isVisible()) await ecran.getByTestId("INT_CREER_Droits").check();
    if (await ecran.getByTestId("SAI_CodeGroupe").isVisible()) await ecran.getByTestId("SAI_CodeGroupe").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BTN_Créer").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : Info (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création Groupe.
  });

  test("Créer — règle Groupe/EnregistreNouveau/R1 : :CodeGroupe <> \"\" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-ecran=\"FEN_GestionGroupes\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BTN_Créer").click();
    await expect(page.getByText("Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre.", { exact: false }).first()).toBeVisible();
  });
});
