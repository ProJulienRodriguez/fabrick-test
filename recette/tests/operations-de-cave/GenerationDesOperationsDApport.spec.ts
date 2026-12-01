import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Génération des opérations d'apport » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Opérations de cave › Génération des opérations d'apport", { tag: ["@page-generation-des-operations-d-apport"] }, () => {
  test("Sélection sur type d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur type d'apport", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-types-d-apport\"]").first()).toBeVisible();
  });

  test("Annuler la sélection — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R22", { tag: ["@regle-OPE-R22"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    // « Date de génération » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R23", { tag: ["@regle-OPE-R23"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Type Marc/Lie/Vin/Autres non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R24", { tag: ["@regle-OPE-R24"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Site non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R25", { tag: ["@regle-OPE-R25"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    await ecran.getByRole("radio", { name: "Autres (solides et fluides)", exact: true }).check();
    await ecran.getByLabel("Site apporteur", { exact: true }).selectOption({ index: 0 });
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    // Origine (Annuler la sélection remet bVisuOK à faux, Visualiser le remet à vrai) : « Aucune opération
    // à générer » [OPE-R25] suit une visualisation lancée sans opération ajoutée.
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Aucune opération à générer", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R26", { tag: ["@attend-L11", "@regle-OPE-R26"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Toutes les opérations sont en erreur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R27", { tag: ["@attend-L11", "@regle-OPE-R27"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Présence d'opérations en erreur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Annuler la sélection — règle OPE-R28", { tag: ["@regle-OPE-R28"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    await expect(page.getByText("Visualisation des opérations d'apport non lancée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Bouton — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter les apports sélectionnés", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — règle OPE-R29", { tag: ["@attend-L11", "@regle-OPE-R29"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    // « Choisir l'opération T-0001 » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Apports du", { exact: true }).isVisible()) await ecran.getByLabel("Apports du", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("au", { exact: true }).isVisible()) await ecran.getByLabel("au", { exact: true }).fill("Essai");
    // « Autres (solides et fluides) » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Une entrée par apport", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Date de génération sur la date de l'apport", exact: true }).check();
    await ecran.getByRole("button", { name: "Ajouter les apports sélectionnés", exact: true }).click();
    await expect(page.getByText("Apports Le produit de l'apport sélectionné est inactif. La ligne est ignorée.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test.fixme("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la génération", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Valider — règle OPE-R30", { tag: ["@attend-L11", "@regle-OPE-R30"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la génération", exact: true }).click();
    await expect(page.getByText("Confirmez-vous la génération des opérations d'apports ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-operations-d-apport");
    const ecran = page.locator("[data-page=\"generation-des-operations-d-apport\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
