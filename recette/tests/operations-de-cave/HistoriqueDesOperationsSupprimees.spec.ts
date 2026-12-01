import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Historique des opérations supprimées » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Opérations de cave › Historique des opérations supprimées", { tag: ["@page-historique-des-operations-supprimees"] }, () => {
  test("Imprimer l'historique — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer l'historique", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer l'opération sélectionnée — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer l'opération sélectionnée", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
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

  test("Nouveau (Inser) — règle OPE-R36", { tag: ["@regle-OPE-R36"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R1", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R1"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R2", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R2"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    if (await ecran.getByLabel("Du", { exact: true }).isVisible()) await ecran.getByLabel("Du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Au", { exact: true }).isVisible()) await ecran.getByLabel("Au", { exact: true }).fill("Essai");
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R3", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R4", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R5", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R6", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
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

  test("Modifier (Ctrl+M) — règle OPE-R37", { tag: ["@regle-OPE-R37"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle OPE-R38", { tag: ["@regle-OPE-R38"] }, async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message attendu : Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // Supprimer est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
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
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/historique-des-operations-supprimees");
    const ecran = page.locator("[data-page=\"historique-des-operations-supprimees\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Ligne d'opération" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
