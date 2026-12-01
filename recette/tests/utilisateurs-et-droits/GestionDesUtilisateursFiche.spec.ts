import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Création/Modification d'un utilisateur » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Utilisateurs et droits › Création/Modification d'un utilisateur", { tag: ["@page-gestion-des-utilisateurs-fiche"] }, () => {
  test("Annuler — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Annuler", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Créer — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    // « Groupe d'utilisateurs » : choisir une valeur dans la liste.
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : création Utilisateur.
    // Écriture attendue : suppression Utilisateur.
    // Écriture attendue : suppression Groupe.
  });

  // La règle se déclenche quand l'écriture InstUtilisateur:EnregistreNouveau échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Créer — règle UTI-R1", { tag: ["@regle-UTI-R1"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — règle UTI-R2", { tag: ["@regle-UTI-R2"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai !?");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — règle UTI-R3", { tag: ["@regle-UTI-R3"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai !?");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — règle UTI-R4", { tag: ["@regle-UTI-R4"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    // Valeur différente du champ comparé : la règle doit se déclencher.
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Autre");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("La confirmation du mot de passe est erronée.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — règle UTI-R5", { tag: ["@regle-UTI-R5"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    // « Groupe d'utilisateurs » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Créer — règle COM-R309", { tag: ["@depend-appelant", "@regle-COM-R309"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — règle COM-R310", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R310"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    // Message attendu : Problème à la création d'un utilisateur MySQL : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    // « Groupe d'utilisateurs » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification Utilisateur.
  });

  // La règle se déclenche quand l'écriture InstUtilisateur:EnregistreModifications échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Modifier — règle UTI-R6", { tag: ["@regle-UTI-R6"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-utilisateurs");
    await page.locator("[data-page=\"gestion-des-utilisateurs\"]").getByRole("link", { name: "Nouvel utilisateur", exact: true }).click();
    const ecran = page.locator("[data-page=\"gestion-des-utilisateurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).isVisible()) await ecran.getByLabel("Login (nom d'utilisateur)", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).isVisible()) await ecran.getByLabel("Confirmation du mot de passe", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Groupe d'utilisateurs", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Options : superviseur", exact: true }).check();
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    // Message attendu : Erreur lors de la modification de l'utilisateur : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
