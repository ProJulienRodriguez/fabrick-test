import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des services de viticulture » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Liste des services de viticulture", { tag: ["@page-liste-des-services-de-viticulture"] }, () => {
  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-services-de-viticulture-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nouveau (Inser) — règle APP2-R1", { tag: ["@regle-APP2-R1"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R1", { tag: ["@depend-appelant", "@regle-COM-R1"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R2", { tag: ["@depend-appelant", "@regle-COM-R2"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R6", { tag: ["@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-services-de-viticulture-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modifier (Ctrl+M) — règle APP2-R2", { tag: ["@regle-APP2-R2"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Complété : [APP2-R2] porte sur une table sans ligne sélectionnée ; Ctrl+clic retire la ligne du choix
    // (table multisélection d'origine, TableSelectOccurrence).
    if (await ligne.isVisible()) await ligne.click({ modifiers: ["ControlOrMeta"] });
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  // Constaté le 30/11 : avec les 1 006 lignes choisies, la page se fige environ 23 s au clic sur « Modifier »
  // (chaque mise à jour redessine toute la liste, 2,4 s pour Ctrl+A seul) : le défaut est dans l'écran
  // (rendu des lignes), pas dans ce scénario.
  test("Modifier (Ctrl+M) — règle APP2-R3", { tag: ["@regle-APP2-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Complété : [APP2-R3] porte sur 1 000 lignes sélectionnées ou plus ; Ctrl+A choisit toute la liste (jeu
    // d'essai : plus de 1 000 services de viticulture).
    if (await ligne.isVisible()) await ligne.press("ControlOrMeta+a");
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message attendu : Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Complété : la confirmation d'origine (Supprimer : Dialogue("%1", sMessage, sVerbeConfirmation), boutons
    // « %2 » / « Ne pas %2 ») se répond par « Supprimer ».
    const confirmer = page.getByRole("dialog").getByRole("button", { name: "Supprimer", exact: true });
    await confirmer.waitFor({ state: 'visible', timeout: 3000 }).then(() => confirmer.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle APP2-R4", { tag: ["@attend-L18", "@regle-APP2-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Complété : [APP2-R4] porte sur une table sans ligne sélectionnée ; Ctrl+clic retire la ligne du choix
    // (table multisélection d'origine, TableSelectOccurrence).
    if (await ligne.isVisible()) await ligne.click({ modifiers: ["ControlOrMeta"] });
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle APP2-R5", { tag: ["@regle-APP2-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).last().click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-services-de-viticulture-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-services-de-viticulture");
    const ecran = page.locator("[data-page=\"liste-des-services-de-viticulture\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
