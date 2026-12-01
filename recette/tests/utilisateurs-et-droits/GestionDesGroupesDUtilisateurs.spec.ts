import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Gestion des groupes d'utilisateurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Utilisateurs et droits › Gestion des groupes d'utilisateurs", { tag: ["@page-gestion-des-groupes-d-utilisateurs"] }, () => {
  // Dans l'ordre : « Supprimer » retire le premier groupe que « Modifier » écrit (constaté le 29/11 :
  // 404 sur l'écriture quand les deux se jouent en même temps, réussi seul).
  test.describe.configure({ mode: 'default' });
  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Modifier — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().check();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).check();
    if (await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).isVisible()) await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification Groupe.
    // Écriture attendue : modification Utilisateur.
  });

  // La règle se déclenche quand l'écriture HModifie échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Modifier — règle COM-R311", { tag: ["@depend-appelant", "@regle-COM-R311"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier", exact: true }).click();
    await expect(page.getByText("Echec de la mise a jour du groupe d'utilisateur.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().check();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).check();
    if (await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).isVisible()) await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : suppression Groupe.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer — règle COM-R309", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R309"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Supprimer", exact: true }).click();
    await expect(page.getByText("Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Créer — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).first().check();
    if (await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Privilèges du groupe d'utilisateur", exact: true }).nth(1).check();
    if (await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).isVisible()) await ecran.getByLabel("Nom du groupe d'utilisateurs", { exact: true }).fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création Groupe.
  });

  test("Créer — règle COM-R312", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R312"] }, async ({ page }) => {
    await page.goto("/#/gestion-des-groupes-d-utilisateurs");
    const ecran = page.locator("[data-page=\"gestion-des-groupes-d-utilisateurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Créer", exact: true }).click();
    await expect(page.getByText("Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });
});
