import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Historique des opérations » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Opérations de cave › Historique des opérations", { tag: ["@page-historique-des-operations"] }, () => {
  test("Imprimer l'historique — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer l'historique", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer l'opération sélectionnée — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer l'opération sélectionnée", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — règle OPE-R14", { tag: ["@regle-OPE-R14"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    // Message attendu : … L'opération a été supprimé sur un autre poste.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — règle OPE-R15", { tag: ["@regle-OPE-R15"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    // Message attendu : … Le type de mouvement Manquant/Inventaire ne peut pas être modifié. Veuillez passer par la saisie des manquants/inventaire.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — règle OPE-R16", { tag: ["@regle-OPE-R16"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    await expect(page.getByText("Ce type de mouvement est inconnu.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier l'opération", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle OPE-R17", { tag: ["@regle-OPE-R17"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R1", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R1"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R2", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R2"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R6", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle OPE-R18", { tag: ["@regle-OPE-R18"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle OPE-R19", { tag: ["@regle-OPE-R19"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message attendu : Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Écriture attendue : suppression OPERATIONS_LIGNES.
    // Écriture attendue : suppression OPERATIONS_ENTETES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R107", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R107"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Ne pas afficher les ruptures par numéro d'opération", exact: true }).check();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Suppression d'opération ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle COM-R11", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Supprimer (Suppr) — règle COM-R108", { tag: ["@depend-appelant", "@regle-COM-R108"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Suppression des lignes de stocks échouées, opération abandonnée ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle OPE-R20", { tag: ["@hors-perimetre", "@regle-OPE-R20"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle OPE-R21", { tag: ["@regle-OPE-R21"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations");
    const ecran = page.locator("[data-page=\"historique-des-operations\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
