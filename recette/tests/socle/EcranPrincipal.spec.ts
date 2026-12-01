import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Ecran Principal » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Socle › Ecran Principal", { tag: ["@page-ecran-principal"] }, () => {
  test("Société — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Société", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"societe\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Société — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Société", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Société — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Société", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Société — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Société", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal", exact: true }).click();
    await expect(page.locator("[data-page=\"journal-de-bord\"]").first()).toBeVisible();
  });

  test("Campagnes — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Campagnes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-campagnes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Débloquer la sélection de campagne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Débloquer la sélection de campagne", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Débloquer la sélection de campagne — règle COM-R6", { tag: ["@attend-L19", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Débloquer la sélection de campagne", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fin de campagne — cas nominal", { tag: ["@attend-L16", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Écriture attendue : modification SOCIETE.
    // Écriture attendue : création CAMPAGNES.
    // Écriture attendue : création SYS_CHAMPS_COMPLEMENTS_VALEURS.
    // Écriture attendue : modification APPORTEURS.
  });

  test("Fin de campagne — règle COM-R182", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R182"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    await expect(page.getByText("Veuillez fermer toutes les fenêtres avant de procéder à la fin de campagne.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fin de campagne — règle COM-R183", { tag: ["@depend-appelant", "@regle-COM-R183"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    await expect(page.getByText("Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fin de campagne — règle COM-R184", { tag: ["@attend-L16", "@depend-appelant", "@regle-COM-R184"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin de campagne — règle COM-R185", { tag: ["@attend-L16", "@depend-appelant", "@regle-COM-R185"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin de campagne — règle COM-R186", { tag: ["@attend-L16", "@depend-appelant", "@regle-COM-R186"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : La campagne … a déjà été ouverte. Le report des compléments Apporteurs ne sera pas effectué.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fin de campagne — règle COM-R187", { tag: ["@attend-L16", "@depend-appelant", "@regle-COM-R187"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Fin de campagne", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Couper — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Couper", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Copier — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Copier", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Coller — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Coller", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — cas nominal", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Quitter — règle SOC-R1", { tag: ["@attend-connexion", "@hors-perimetre", "@regle-SOC-R1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle SOC-R2", { tag: ["@regle-SOC-R2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle COM-R188", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R188"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Quitter — règle COM-R127", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R128", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R129", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R130", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R131", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R132", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R133", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R134", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R135", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R136", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R137", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Quitter — règle COM-R138", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Quitter", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Début — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Début", exact: true }).click();
    // Dialogue attendu : ToastAffiche (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Fin — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fin", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Appliquer les correctifs — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Appliquer les correctifs", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création PAYS.
    // Écriture attendue : création ALCOOL_OBTENU.
    // Écriture attendue : modification OPERATIONS_LIGNES.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    // Écriture attendue : modification PREFACTURES_ENTETES.
    await expect(ecran.first()).toBeVisible();
  });

  test("Appliquer les correctifs — règle SOC-R3", { tag: ["@hors-perimetre", "@regle-SOC-R3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    // « A partir de la version » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Appliquer les correctifs", exact: true }).click();
    await expect(page.getByText("Pas de n° de version saisi!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  // La règle se déclenche quand l'écriture HSupprimeTout échoue : cela dépend de l'état de la base
  // (doublon, contrainte), pas des valeurs saisies. Préparer cette donnée, puis retirer `fixme`.
  test.fixme("Appliquer les correctifs — règle COM-R108", { tag: ["@depend-appelant", "@regle-COM-R108"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Appliquer les correctifs", exact: true }).click();
    // Message attendu : Suppression des lignes de stocks échouées, opération abandonnée ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Exécuter Script — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Exécuter Script", exact: true }).click();
    // Message d'information attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Util. Interne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Util. Interne", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apporteurs", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Historique — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Historique Mouvements de parts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-de-l-historique-des-parts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nouveau mouvement — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Nouveau mouvement", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Contrôle parts — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Contrôle parts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"controle-des-parts-sociales-sur-declaration\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apports", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Récapitulatif — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Récapitulatif", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"recapitulatif-des-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Bons de livraison — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Bons de livraison", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-bons-de-livraison\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Virements — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Virements", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-virements\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Stocks — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Stocks", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-stocks-de-produit\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apport — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apport", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-d-apport\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Achat — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Achat", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-d-achat\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogement entrée — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogement entrée", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-relogement-entree\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Historique — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Historique Entrées", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Génération d'apports — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Génération d'apports", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"generation-des-operations-d-apport\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Liens internets — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Liens internets", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liens-internet\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogement sortie — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogement sortie", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-relogement-sortie\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Vente/CF — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Vente/CF", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-vente\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Manquant/Inventaire — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Manquant inventaire", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-manquant-inventaire\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Historique — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Historique Sorties", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("FVL — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "FVL Fiches de version logiciel", exact: true }).click();
    await expect(page.locator("[data-page=\"fiches-de-version-logiciel\"]").first()).toBeVisible();
  });

  test.fixme("Télémaintenance — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Télémaintenance", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Télémaintenance — règle COM-R189", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R189"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Télémaintenance", exact: true }).click();
    // Message attendu : Le fichier : … est en cours d'utilisation ! Veuillez le fermer avant de relancer la mise à jour.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("A propos — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "A propos", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mettre à jour — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mettre à jour", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Débogage — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Débogage", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Affichage — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Affichage", exact: true }).click();
    await expect(page.locator("[data-page=\"restauration-des-parametres-par-defaut-d\"]").first()).toBeVisible();
  });

  test("Transférer la base — cas nominal", { tag: ["@attend-L17"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Transférer la base", exact: true }).click();
    await expect(page.locator("[data-page=\"transfert-de-base-de-donnees\"]").first()).toBeVisible();
    // Message d'information attendu.
  });

  test.fixme("Sauvegardes/Restaurations — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sauvegardes/Restaurations", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("D.R.M — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "D.R.M", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"edition-de-la-drm\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dépôt de D.R.M — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dépôt de D.R.M", exact: true }).click();
    await expect(page.locator("[data-page=\"validation-du-depot-de-la-drm\"]").first()).toBeVisible();
  });

  test("Distillation — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distillation", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-distillation\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Repasse — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Repasse", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-repasse\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dilution alcoolique — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dilution alcoolique", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-dilution-alcoolique\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Embouteillage — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Embouteillage", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-d-embouteillage\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Régularisation — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Régularisation", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"operation-de-regularisation\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Historique — cas nominal (4)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Historique Production", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Fenêtre test — cas nominal", { tag: ["@hors-perimetre", "@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Fenêtre test", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"test\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Textes courriers — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Textes courriers", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"listes-des-textes-courriers\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Envois de courriels — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Envois de courriels", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-envois-de-courriels\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Clients — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Clients", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-clients\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Fournisseurs — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Fournisseurs", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-fournisseurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Transporteurs — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Transporteurs", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-transporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Sites apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sites apporteurs", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sites-apporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Recettes douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Recettes douanes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-recettes-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Services de viticultures — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Services de viticultures", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-services-de-viticulture\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Courtiers — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Courtiers", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-courtiers\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Sous entrepositaires — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sous entrepositaires", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sous-entrepositaires\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Journal — cas nominal (2)", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal — règle COM-R190", { tag: ["@depend-appelant", "@regle-COM-R190"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R192", { tag: ["@depend-appelant", "@regle-COM-R192"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Référence : … inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R201", { tag: ["@depend-appelant", "@regle-COM-R201"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Journal — règle COM-R202", { tag: ["@depend-appelant", "@regle-COM-R202"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Confirmez-vous le passage de … préfactures en factures ? Total H.T= … € Total T.V.A= … € Total T.T.C= … €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R203", { tag: ["@depend-appelant", "@regle-COM-R203"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] …:maGestionFeux:tabElements…:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R204", { tag: ["@depend-appelant", "@regle-COM-R204"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R205", { tag: ["@depend-appelant", "@regle-COM-R205"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Journal — règle COM-R206", { tag: ["@depend-appelant", "@regle-COM-R206"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Journal — règle COM-R208", { tag: ["@depend-appelant", "@regle-COM-R208"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : … E-Mail : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R181", { tag: ["@depend-appelant", "@regle-COM-R181"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Journal — règle COM-R209", { tag: ["@depend-appelant", "@regle-COM-R209"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Le répertoire : … est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R210", { tag: ["@depend-appelant", "@regle-COM-R210"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : … Création du répertoire : … échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R211", { tag: ["@depend-appelant", "@regle-COM-R211"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : Le répertoire : …_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R212", { tag: ["@depend-appelant", "@regle-COM-R212"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : … Création du répertoire : …_SM échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R213", { tag: ["@depend-appelant", "@regle-COM-R213"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : … Création du fichier détail de mailing échoué ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Journal — règle COM-R214", { tag: ["@depend-appelant", "@regle-COM-R214"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Journal Parts sociales", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Balance — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Balance", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Grand livre — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Grand livre", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Fiche individuelle — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Fiche individuelle", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de présence — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste de présence", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Convocation — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Convocation", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Ajustement parts — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Ajustement parts", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Export AG — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Export AG", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"exportation-des-parts-sociales-invitation-ag\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Imports apports — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Imports apports", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("E. N. Marcs — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "E. N. Marcs", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("E. N. Lies — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "E. N. Lies", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("E.M.O. Vins — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "E.M.O. Vins", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Préfactures — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Préfactures", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-prefactures\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Factures — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Factures", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-prefactures\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Extractions comptables — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Extractions comptables", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-extractions-comptables\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Contrats — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Contrats", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contrats\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Export DC-2 — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Export DC-2 — règle COM-R215", { tag: ["@depend-appelant", "@regle-COM-R215"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    await expect(page.getByText("Aucun enregistrement sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R216", { tag: ["@depend-appelant", "@regle-COM-R216"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    await expect(page.getByText("Export Contrat au format DC-2 Le site de distillerie sélectionné ne comporte pas de code FranceAgrimer ou de n° de SIRET.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R217", { tag: ["@depend-appelant", "@regle-COM-R217"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    await expect(page.getByText("Export Contrat au format DC-2 Le site de distillerie sélectionné est inconnu.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R218", { tag: ["@depend-appelant", "@regle-COM-R218"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    await expect(page.getByText("Export Contrat au format DC-2 Les paramètres de la société ne comporte pas de code FranceAgrimer ou de n° de SIRET.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R219", { tag: ["@depend-appelant", "@regle-COM-R219"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    // Message attendu : Export Contrat au format DC-2 ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R220", { tag: ["@depend-appelant", "@regle-COM-R220"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    // Message attendu : N° de module … incorrect dans fonction WCP2_Ecran:Affiche_Menu_Par_Module.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R221", { tag: ["@depend-appelant", "@regle-COM-R221"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    // Message attendu : Abandon du programme ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Export DC-2 — règle COM-R222", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R222"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("link", { name: "Export DC-2", exact: true }).click();
    await expect(page.getByText("Le nombre de poste connecté dépasse le nombre de poste autorisé par votre licence", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Transfert — cas nominal", { tag: ["@attend-L1"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Transfert", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-transferts-d-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Génération d'apports — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Génération d'apports", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"generation-des-operations-d-apport\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Distil. de crise — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distil. de crise", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("D.P.L.C. — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "D.P.L.C.", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Contrats divers — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Contrats divers", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"etats-france-agrimer\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Saisie DR/SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Saisie DR/SV8", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"declaration-de-recolte-sv8\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("DR — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "DR", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-declarations-de-recoltes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Volumes SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Volumes SV8", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-volumes-sv8\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Collecte", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-collectes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Saisie Collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Saisie Collecte", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"collecte\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apurement SV8 — cas nominal", { tag: ["@attend-L10", "@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement SV8", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
  });

  test("Apurement SV8 — règle COM-R223", { tag: ["@depend-appelant", "@regle-COM-R223"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement SV8", exact: true }).nth(0).click();
    await expect(page.getByText("Le type d'apport associé au SV8 n'est pas correctement paramétré (Voir apports / Paramètres / Paramètres apurement SV8)", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modification mot de passe administrateur — cas nominal", { tag: ["@attend-connexion", "@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Modification mot de passe administrateur", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Génération mot de passe utilisateur — cas nominal", { tag: ["@attend-connexion", "@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Génération mot de passe utilisateur", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mode administrateur — cas nominal", { tag: ["@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Mode administrateur", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    await expect(ecran.first()).toBeVisible();
  });

  test("Paramètres — cas nominal", { tag: ["@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Paramètres", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : création SYS_CompteurJDB.
    // Écriture attendue : suppression SYS_CompteurJDB.
    // Écriture attendue : création JOURNAL_DE_BORD.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Export sorties — cas nominal", { tag: ["@attend-L3"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Export sorties", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"compilation-annuelle-des-expeditions-d-alcool\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Préférences — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Préférences", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Préférences — règle COM-R224", { tag: ["@depend-appelant", "@regle-COM-R224"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Préférences", exact: true }).click();
    await expect(page.getByText("La familleFiltre est obligatoire si une CleFiltre est définie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Préférences — règle COM-R225", { tag: ["@depend-appelant", "@regle-COM-R225"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Préférences", exact: true }).click();
    // Message attendu : Famille : … Clé : … Paramètre inexistant !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Options — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Options", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Banques — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Banques", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-banques\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Mise à jour de la licence en ligne — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mise à jour de la licence en ligne", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mise à jour de la licence en ligne — règle COM-R226", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R226"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Mise à jour de la licence en ligne", exact: true }).click();
    // Message attendu : Abandon du programme ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Mise à jour de la licence en ligne — règle COM-R227", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R227"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Mise à jour de la licence en ligne", exact: true }).click();
    // Message attendu : Abandon du programme ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Mise à jour de la licence par fichier — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mise à jour de la licence par fichier", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Réindexation — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Réindexation", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Cascade — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Cascade", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Mosaïque horizontale — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mosaïque horizontale", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Mosaïque verticale — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mosaïque verticale", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réorganiser les icônes — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Réorganiser les icônes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Icônise tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Icônise tout", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Restaure tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Restaure tout", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer tout — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer tout", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer le changement de logo — cas nominal", { tag: ["@attend-L19", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Activer le changement de logo", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Corriger les caractères anormaux — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Corriger les caractères anormaux", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification sTable.
  });

  test.fixme("Mise à jour des libellés — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mise à jour des libellés", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Mise à jour des libellés — règle SOC-R4", { tag: ["@regle-SOC-R4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mise à jour des libellés", exact: true }).click();
    await expect(page.getByText("Confirmez vous la mise à jour des libellés ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Contrôle de l'intégrité référentielle — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Contrôle de l'intégrité référentielle", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : modification sTable.
  });

  test("Contrôle et correction l'intégrité référentielle — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Contrôle et correction l'intégrité référentielle", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression :sTableUtilisee.
    // Écriture attendue : modification :sTableUtilisee.
    await expect(ecran.first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle COM-R229", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R229"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle et correction l'intégrité référentielle", exact: true }).click();
    // Message attendu : … : … enregistrements supprimés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle COM-R230", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R230"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle et correction l'intégrité référentielle", exact: true }).click();
    // Message attendu : … : … enregistrements n'ont pas pu être supprimés.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Contrôle et correction l'intégrité référentielle — règle COM-R231", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R231"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Contrôle et correction l'intégrité référentielle", exact: true }).click();
    // Message attendu : Nous vous rappelons que … est une opération délicate non réengageable. Nous vous conseillons fortement d'effectuer une sauvegarde de vos données avant.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test.fixme("Export des fichiers de contrôles — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Export des fichiers de contrôles", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever l'intégrité Référentielle — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever l'intégrité Référentielle", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Remettre l'intégrité référentielle — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Remettre l'intégrité référentielle", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Liens Internet — cas nominal", { tag: ["@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Liens Internet", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liens-internet\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Purger le journal de bord — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Purger le journal de bord", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression JOURNAL_DE_BORD.
  });

  test("Utilisation interne — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Utilisation interne", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Activer le volet Debug — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Activer le volet Debug", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Sites apporteurs — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sites apporteurs", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sites-apporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Sous entrepositaires — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sous entrepositaires", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sous-entrepositaires\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Types de droits — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types de droits", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-de-droits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles de produits douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles de produits douanes", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-produits-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits douanes", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles de produits — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles de produits", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-produits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits de paiement", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-de-paiement\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Unités de stockages — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Unités de stockages", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-unites-de-stockages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nomenclature CEE — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Nomenclature CEE", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-nomenclatures-cee\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Zones viticoles — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Zones viticoles", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-zones-viticoles\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Action 1", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("BtnCroix — cas nominal", async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Croix", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Clic droit->Lister les fenêtres ouvertes Clic Gauche ou flèche>Gestion de l'affichage des fenêtres — cas nominal", { tag: ["@hors-perimetre", "@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Menu fenetres MDI", exact: true }).click();
    await expect(page.locator("[data-page=\"mdi\"]").first()).toBeVisible();
  });

  test("Liste des sites apporteurs — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Liste des sites apporteurs", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Recettes des douanes — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Recettes des douanes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-recettes-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Services de viticultures — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Services de viticultures", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-services-de-viticulture\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Communes de déclaration — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Communes de déclaration", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-communes-de-declaration\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Zones viticoles — cas nominal (2)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Zones viticoles", exact: true }).nth(2).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-zones-viticoles\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits SV8 — cas nominal", { tag: ["@attend-L10"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits SV8", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-sv8\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Types d'apporteur — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types d'apporteur", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-d-apporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modes de règlement — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modes de règlement", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-modes-de-reglement\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Secteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Secteurs", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-secteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Racines comptables — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Racines comptables", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-racines-comptables\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Distilleries apporteuses — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distilleries apporteuses", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-distilleries-apporteuses\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dépôts — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dépôts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-depots\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Transporteurs — cas nominal (2)", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Transporteurs", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-transporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Courtiers — cas nominal (2)", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Courtiers", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-courtiers\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Fonctions des contacts — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Fonctions des contacts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-fonctions-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Contacts — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Contacts", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("RIB/IBAN — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "RIB/IBAN", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-rib-iban\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Pays — cas nominal", { tag: ["@attend-L7"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Pays", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"pays-liste-et-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Paramètres SV8/DR — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres SV8/DR", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Compléments — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Compléments", exact: true }).nth(1).click();
    await expect(page.locator("[data-page=\"complements\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Compteurs alcooliques — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Compteurs alcooliques", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-compteurs-alcooliques\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Cuves — cas nominal", { tag: ["@attend-L16"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Cuves", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-cuves\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Paramètres — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres Production", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Recalcul des stocks — cas nominal", { tag: ["@attend-L3", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Recalcul des stocks", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression STOCKS_PRODUITS.
    // Écriture attendue : création STOCKS_PRODUITS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Recalcul des stocks — règle COM-R232", { tag: ["@depend-appelant", "@regle-COM-R232"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("button", { name: "Recalcul des stocks", exact: true }).click();
    // Message attendu : Confirmez-vous le recalcul des stocks au : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Toutes les opérations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Toutes les opérations", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apports — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apports", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Achats — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Achats", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements entrée — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements entrée", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Distillations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distillations", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Repasses — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Repasses", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dilutions alcooliques — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dilutions alcooliques", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Embouteillages — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Embouteillages", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Régularisations — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Régularisations", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements sortie — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements sortie", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ventes/CF — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Ventes CF", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Manquants/Inventaires — cas nominal", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Manquants inventaires", exact: true }).and(page.locator('[href="#/historique-des-operations-supprimees"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apports — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apports", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Achats — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Achats", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements entrée — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements entrée", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Distillations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distillations", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Repasses — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Repasses", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dilutions alcooliques — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dilutions alcooliques", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Embouteillages — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Embouteillages", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Régularisations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Régularisations", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements sortie — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements sortie", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ventes/CF — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Ventes CF", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Manquants/Inventaires — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Manquants inventaires", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Apports — cas nominal (4)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apports", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Achats — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Achats", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements entrée — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements entrée", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Distillations — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Distillations", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Repasses — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Repasses", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Dilutions alcooliques — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Dilutions alcooliques", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Embouteillages — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Embouteillages", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Régularisations — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Régularisations", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Relogements sortie — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Relogements sortie", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ventes/CF — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Ventes/CF", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Manquants/Inventaires — cas nominal (3)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Manquants/Inventaires", exact: true }).and(page.locator('[href="#/historique-des-operations"]')).first().click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Zones viticoles — cas nominal (3)", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Zones viticoles", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-zones-viticoles\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Types de vin — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types de vin", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-de-vin\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles d'apport", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-d-apport\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Types d'apport — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types d'apport", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-d-apport\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles de produits douanes — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles de produits douanes", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-produits-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits douanes — cas nominal (2)", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits douanes", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-douanes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles de produits — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles de produits", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-produits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits de paiement — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits de paiement", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-de-paiement\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits — cas nominal (2)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Paramètres apports — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres apports", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Compléments — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Compléments", exact: true }).nth(0).click();
    await expect(page.locator("[data-page=\"complements\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Importation Apporteurs Excel — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation Apporteurs Excel", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-apporteurs\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation Contacts Excel — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation Contacts Excel", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation MultiVin — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation MultiVin", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-donnees-de-multivin\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation UCVA — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation UCVA", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-donnees-de-ucva\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation Douence — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation Douence", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-donnees-de-douence\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation Violes — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation Violes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-donnees-de-violes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation des IBAN — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Importation des IBAN", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification CCCAVET4.
  });

  test("Importation des IBAN — règle COM-R233", { tag: ["@depend-appelant", "@regle-COM-R233"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation des IBAN", exact: true }).click();
    // Message attendu : Import IBAN ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importation des IBAN — règle COM-R234", { tag: ["@depend-appelant", "@regle-COM-R234"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation des IBAN", exact: true }).click();
    // Message attendu : Modalité de paiement id … introuvable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "importation Nom/Nom exploitation avec civilité UCVA", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : modification APPORTEURS.
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — règle COM-R235", { tag: ["@depend-appelant", "@regle-COM-R235"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "importation Nom/Nom exploitation avec civilité UCVA", exact: true }).click();
    // Message attendu : Importation Nom/Nom exploitation AVEC civilité UCVA ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("importation Nom/Nom exploitation avec civilité UCVA — règle COM-R236", { tag: ["@depend-appelant", "@regle-COM-R236"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "importation Nom/Nom exploitation avec civilité UCVA", exact: true }).click();
    // Message attendu : Apporteur Code : … Nom : … introuvable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Importation des collectes — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation des collectes", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-collectes\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Libellé des mouvements — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Libellé des mouvements", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-libelles-des-mouvements\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Types de parts sociales — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types de parts sociales", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-de-parts-sociales\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Codes mouvements — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Codes mouvements", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-codes-mouvements\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Arrêté des parts sociales — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Arrêté des parts sociales", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification PARTS_HISTORIQUE_MVT.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Arrêté des parts sociales — règle COM-R237", { tag: ["@depend-appelant", "@regle-COM-R237"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("link", { name: "Arrêté des parts sociales", exact: true }).click();
    // Message attendu : Confirmez-vous l'arrêté des mouvements de parts sociales en date du : … ?.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Arrêté des parts sociales — règle COM-R238", { tag: ["@depend-appelant", "@regle-COM-R238"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    // « Le » laissé vide : la règle doit se déclencher.
    await ecran.getByRole("link", { name: "Arrêté des parts sociales", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le dernier arrété des parts en date du : … est postérieur à la date selectionnée. Confirmez-vous l'arrété des parts au ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Sortir — cas nominal", { tag: ["@attend-connexion", "@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Sortir", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Liste simplifiée — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste simplifiée", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste complète — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste complète", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Fiche — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Fiche", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Courrier — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Courrier", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apporteurs non apporteur de Marc — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Apporteurs non apporteur de Marc", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste des bouilleurs — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste des bouilleurs", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Relance Prestations Viniques Non Soldées — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Relance Prestations Viniques Non Soldées", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("SV8 manquant — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "SV8 manquant", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Attestation exonération TVA — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Attestation exonération TVA", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Document Unique Récapitulatif — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Document Unique Récapitulatif", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Paramétrage — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramétrage Modèles d'import", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"table-modele-d-importation-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation des apports — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation des apports", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Importation Winstar — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Importation Winstar", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"importation-des-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Journal des apports par produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal des apports par produit", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports par type de produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal des apports par type de produit", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports supprimés par produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal des apports supprimés par produit", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports supprimés par type de produit — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal des apports supprimés par type de produit", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Journal des apports par transporteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Journal des apports par transporteur", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Relevé des apports par apporteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Relevé des apports par apporteur", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apports par distillerie apporteuse — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Apports par distillerie apporteuse", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Répartitions Groupement/Cave — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Répartitions Groupement/Cave", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Déclaration d'apport — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Déclaration d'apport", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Feuille d’entrepôt — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Feuille d’entrepôt", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Répartitions cave-groupement — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Répartitions cave-groupement", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"repartition-cave-groupement\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Création/Modification d'une requête — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Création/Modification d'une requête", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Création/Modification d'une édition — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Création/Modification d'une édition", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Lancement d'une édition personnalisée — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Lancement d'une édition personnalisée", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Taux de TVA — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Taux de TVA", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-taux-de-tva\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Familles produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Familles produits de paiement", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-familles-de-produits-de\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Produits de paiement — cas nominal (3)", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Produits de paiement", exact: true }).nth(2).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-produits-de-paiement\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Paramètres — cas nominal (3)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres Comptabilité", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Calcul automatique de la collecte — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Calcul automatique de la collecte", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression BASE_PAIEMENT_COLLECTE.
  });

  test("Calcul automatique de la collecte — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Calcul automatique de la collecte", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Recalcul du rendement kg/hl de la DR — cas nominal", { tag: ["@attend-L10", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Recalcul du rendement kg/hl de la DR", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification DECLARATION_RECOLTE.
  });

  test("Recalcul du rendement kg/hl de la DR — règle COM-R239", { tag: ["@depend-appelant", "@regle-COM-R239"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Recalcul du rendement kg/hl de la DR", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Recalcul de la date de fin d'engagement — cas nominal", { tag: ["@attend-L10", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Recalcul de la date de fin d'engagement", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Écriture attendue : modification APPORTEURS.
  });

  test("Génération des préfactures de collecte — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Génération des préfactures de collecte", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"generation-des-prefactures\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Génération des préfactures d'apport — cas nominal", { tag: ["@attend-L8"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Génération des préfactures d'apport", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"generation-des-prefactures\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Edition des préfactures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Edition des préfactures", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Edition des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Edition des factures", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Réédition des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Réédition des factures", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Récapitulatif de pointage des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Récapitulatif de pointage des factures", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  // Détail_pointage_des_factures est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Détail de pointage des factures — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Détail de pointage des factures", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de virement (annexe 4) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste de virement (annexe 4)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de virement-Avec les quantités (annexe 4) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste de virement-Avec les quantités (annexe 4)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste de pointage des virements — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste de pointage des virements", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Apurement SV8 — cas nominal (2)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement SV8", exact: true }).nth(1).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Types d'alcool — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Types d'alcool", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-types-d-alcool\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Paramètres — cas nominal (4)", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres Sortie paramètre", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Etat Nominatif des Marcs — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat Nominatif des Marcs", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat Nominatif des Lies — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat Nominatif des Lies", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mises en œuvre Vins — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mises en œuvre Vins", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Information producteur — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Information producteur", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Information producteur (Lettre) — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Information producteur (Lettre)", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Distillation de crise — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Distillation de crise", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mise en œuvre D.P.L.C. — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mise en œuvre D.P.L.C.", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat de mise en œuvre : contrats divers — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mise en œuvre : contrats divers", exact: true }).nth(0).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Liste des éditions FranceAgriMer — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Liste des éditions FranceAgriMer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Etat Nominatif des Marcs — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat Nominatif des Marcs", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat Nominatif des Marcs — règle COM-R240", { tag: ["@depend-appelant", "@regle-COM-R240"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Etat Nominatif des Marcs", exact: true }).nth(1).click();
    await expect(page.getByText("Aucun enregistrement sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Etat Nominatif des Marcs — règle COM-R241", { tag: ["@depend-appelant", "@regle-COM-R241"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Etat Nominatif des Marcs", exact: true }).nth(1).click();
    // Message attendu : Export France AgriMer ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Etat Nominatif des Lies — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat Nominatif des Lies", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mises en œuvre Vins — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mises en œuvre Vins", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Distillation de crise — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Distillation de crise", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mise en œuvre D.P.L.C. — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mise en œuvre D.P.L.C.", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Etat de mise en œuvre : contrats divers — cas nominal (2)", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Etat de mise en œuvre : contrats divers", exact: true }).nth(1).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Apurement — cas nominal", { tag: ["@attend-L20", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Apurement", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Apurement — règle COM-R242", { tag: ["@depend-appelant", "@regle-COM-R242"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement", exact: true }).click();
    await expect(page.getByText("Aucun enregistrement à exporter", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Apurement — règle COM-R243", { tag: ["@depend-appelant", "@regle-COM-R243"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement", exact: true }).click();
    await expect(page.getByText("Le document n'a pas pu être créé.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Apurement — règle COM-R244", { tag: ["@depend-appelant", "@regle-COM-R244"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Apurement", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Paramètres Régie — cas nominal", { tag: ["@attend-L4"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Paramètres Régie", exact: true }).click();
    await expect(page.locator("[data-page=\"parametres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
  });

  test("Toutes les opérations — cas nominal (2)", { tag: ["@attend-L2"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Toutes les opérations", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"historique-des-operations-supprimees\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modification directe — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modification directe", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"modification-des-degres\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Appliquer des bonifications — cas nominal", { tag: ["@attend-L15", "@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Appliquer des bonifications", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"selection\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
  });

  test("Registre des entrées — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Registre des entrées", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Registre des sorties — cas nominal", { tag: ["@attend-L20", "@attend-L9", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Registre des sorties", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test.fixme("Traitement de texte — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Traitement de texte", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Tableur — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tableur", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Editeur d'image — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Editeur d'image", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Lecteur_PDF n'ouvre que fen_pdf, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Lecteur PDF — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Lecteur PDF", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Editeur HTML — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Editeur HTML", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Editeur HTML pour les emails — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Editeur HTML pour les emails", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Editeur de diagramme — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Editeur de diagramme", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  test("Replier le volet latéral — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Replier le volet latéral", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Déplier le volet latéral — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Déplier le volet latéral", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Replier le volet supérieur — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Replier le volet supérieur", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Déplier le volet supérieur — cas nominal", { tag: ["@hors-perimetre", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Site par défaut » : choisir une valeur dans la liste.
    // « Campagne en cours » : choisir une valeur dans la liste.
    // « Simuler un réseau lent » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Fichier", { exact: true }).isVisible()) await ecran.getByLabel("Fichier", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("A partir de la version", { exact: true }).isVisible()) await ecran.getByLabel("A partir de la version", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ref", { exact: true }).isVisible()) await ecran.getByLabel("Ref", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Le", { exact: true }).isVisible()) await ecran.getByLabel("Le", { exact: true }).fill("2026-01-01");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Déplier le volet supérieur", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  // Sans objet : Option1 n'ouvre que Paramétrage des notifications de mise à jour, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Paramétrer la fréquence du contrôle des mises à jour — cas nominal", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Paramétrer la fréquence du contrôle des mises à jour", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });

  // Sans objet : Option1 n'ouvre que Paramétrage des notifications de mise à jour, remplacé(s) ou abandonné(s) dans la nouvelle application.
  test.fixme("Paramétrer la fréquence du contrôle des mises à jour — cas nominal (2)", { tag: [] }, async ({ page }) => {
    await page.goto("/#/ecran-principal");
    const ecran = page.locator("[data-page=\"ecran-principal\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Somme" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Paramétrer la fréquence du contrôle des mises à jour", exact: true }).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(ecran.first()).toBeVisible();
  });
});
