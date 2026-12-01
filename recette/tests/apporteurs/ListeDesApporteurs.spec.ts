import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des apporteurs » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Liste des apporteurs", { tag: ["@page-liste-des-apporteurs"] }, () => {
  test("Sélection rapide — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection rapide", exact: true }).click();
    await expect(page.locator("[data-page=\"selection-rapide\"]").first()).toBeVisible();
  });

  test("Mise à jour rapide — cas nominal", { tag: ["@attend-L17"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Mise à jour rapide", exact: true }).click();
    await expect(page.locator("[data-page=\"mise-a-jour-rapide\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Mise à jour rapide — règle COM-R6", { tag: ["@attend-connexion", "@attend-L19", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Mise à jour rapide", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"fiche-apporteur\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nouveau (Inser) — règle APP2-R12", { tag: ["@regle-APP2-R12"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    // « Actif » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R1", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R1"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    // « Actif » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R2", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R2"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    // « Actif » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"fiche-apporteur\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modifier (Ctrl+M) — règle APP2-R13", { tag: ["@regle-APP2-R13"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // [APP2-R13] aucune ligne sélectionnée : Ctrl+clic sur la case « Apporteur » retire la ligne choisie de la sélection.
    if (await ligne.isVisible()) await ligne.click({ modifiers: ["ControlOrMeta"] });
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle APP2-R14", { tag: ["@attend-L10", "@regle-APP2-R14"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // [APP2-R14] 1 000 lignes sélectionnées ou plus : Ctrl+A choisit toute la liste (jeu d'essai : plus de 1 000 apporteurs actifs).
    if (await ligne.isVisible()) await ligne.press("ControlOrMeta+a");
    // « Actif » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message attendu : Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).last();
    if (await ligne.isVisible()) await ligne.click();
    // « Actif » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle APP2-R15", { tag: ["@regle-APP2-R15"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // [APP2-R15] aucune ligne sélectionnée : Ctrl+clic sur la case « Apporteur » retire la ligne choisie de la sélection.
    if (await ligne.isVisible()) await ligne.click({ modifiers: ["ControlOrMeta"] });
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle APP2-R16", { tag: ["@regle-APP2-R16"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Actif » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"fiche-apporteur\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apporteurs");
    const ecran = page.locator("[data-page=\"liste-des-apporteurs\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Apporteur", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
