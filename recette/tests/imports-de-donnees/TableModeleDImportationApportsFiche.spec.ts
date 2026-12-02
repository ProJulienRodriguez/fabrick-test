import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche modèle d'importation apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Imports de données › Fiche modèle d'importation apports", { tag: ["@page-table-modele-d-importation-apports-fiche"] }, () => {
  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle COM-R114", { tag: ["@depend-appelant", "@regle-COM-R114"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    // « Format » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Valeur du séparateur", { exact: true }).isVisible()) await ecran.getByLabel("Valeur du séparateur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Format date", { exact: true }).isVisible()) await ecran.getByLabel("Format date", { exact: true }).fill("Essai");
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Lignes d'en-tête" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Lignes d'en-tête" }) }).locator("tbody tr").fill("1");
    if (await ecran.getByLabel("Coef. poids", { exact: true }).isVisible()) await ecran.getByLabel("Coef. poids", { exact: true }).fill("1");
    if (await ecran.getByLabel("Coef. volume", { exact: true }).isVisible()) await ecran.getByLabel("Coef. volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Valeur par défaut du champ … incorrecte.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R115", { tag: ["@depend-appelant", "@regle-COM-R115"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Paramétrage du champ … obligatoire.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R116", { tag: ["@depend-appelant", "@regle-COM-R116"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Identification de l'apporteur (code ou CVI) obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R117", { tag: ["@depend-appelant", "@regle-COM-R117"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R118", { tag: ["@depend-appelant", "@regle-COM-R118"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R119", { tag: ["@depend-appelant", "@regle-COM-R119"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le poids brut est paramétré mais pas la tare", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R120", { tag: ["@depend-appelant", "@regle-COM-R120"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("La tare est paramétrée mais pas le poids brut", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R121", { tag: ["@depend-appelant", "@regle-COM-R121"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun poids, ni le volume ne sont paramétrés", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R122", { tag: ["@depend-appelant", "@regle-COM-R122"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    // « Format » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Valeur du séparateur", { exact: true }).isVisible()) await ecran.getByLabel("Valeur du séparateur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Format date", { exact: true }).isVisible()) await ecran.getByLabel("Format date", { exact: true }).fill("Essai");
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Lignes d'en-tête" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Lignes d'en-tête" }) }).locator("tbody tr").fill("1");
    if (await ecran.getByLabel("Coef. poids", { exact: true }).isVisible()) await ecran.getByLabel("Coef. poids", { exact: true }).fill("1");
    if (await ecran.getByLabel("Coef. volume", { exact: true }).isVisible()) await ecran.getByLabel("Coef. volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le numéro par défaut doit être supérieur à 0 !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/table-modele-d-importation-apports");
    await page.locator("[data-page=\"table-modele-d-importation-apports\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"table-modele-d-importation-apports-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
