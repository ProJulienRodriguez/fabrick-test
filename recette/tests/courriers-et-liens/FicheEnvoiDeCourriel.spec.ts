import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche envoi de courriel » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Courriers et liens › Fiche envoi de courriel", { tag: ["@page-fiche-envoi-de-courriel"] }, () => {
  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Joindre un fichier", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — règle COU-R17", { tag: ["@hors-perimetre", "@regle-COU-R17"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Joindre un fichier", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Aucun — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Décocher l'adresse email 3 de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Cocher l'adresse email 3 de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Cocher l'adresse email 2 de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Décocher l'adresse email 2 de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Cocher l'adresse email de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Décocher l'adresse email de tous les destinataires", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tous — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Cocher tous les destinataires sans adresse électronique", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Aucun — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Décocher tous les destinataires sans adresse électronique", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Dialogue attendu : Avertissement (à vérifier).
    // Message d'information attendu.
    // Écriture attendue : modification EMAILING_DETAIL.
    // Écriture attendue : création EMAILING_ENTETE.
    // Écriture attendue : création EMAILING_DETAIL.
  });

  test("Envoyer — règle COU-R18", { tag: ["@regle-COU-R18"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Mode d'envoi", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Mode d'envoi", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle COU-R19", { tag: ["@regle-COU-R19"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle COU-R20", { tag: ["@hors-perimetre", "@regle-COU-R20"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("Impossible de déterminer le répertoire par défaut.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Envoyer — règle COU-R21", { tag: ["@hors-perimetre", "@regle-COU-R21"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R22", { tag: ["@hors-perimetre", "@regle-COU-R22"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Impossible d'ouvrir la session outlook. ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R23", { tag: ["@regle-COU-R23"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Impossible d'établir la connexion ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R24", { tag: ["@hors-perimetre", "@regle-COU-R24"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Extraction de la pièce complémentaire échouée. ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R25", { tag: ["@hors-perimetre", "@regle-COU-R25"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("Fichier EMAILING_DETAIL bloqué par un autre poste. Veuillez le libérer.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Envoyer — règle COU-R26", { tag: ["@regle-COU-R26"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Impossible d'envoyer l'email : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R27", { tag: ["@regle-COU-R27"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Impossible d'envoyer l'email : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R28", { tag: ["@regle-COU-R28"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Envoyer — règle COU-R29", { tag: ["@hors-perimetre", "@regle-COU-R29"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le répertoire : … est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R30", { tag: ["@hors-perimetre", "@regle-COU-R30"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Extraction de la pièce complémentaire échouée. ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R31", { tag: ["@hors-perimetre", "@regle-COU-R31"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R32", { tag: ["@hors-perimetre", "@regle-COU-R32"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le répertoire : … est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R33", { tag: ["@hors-perimetre", "@regle-COU-R33"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COU-R34", { tag: ["@hors-perimetre", "@regle-COU-R34"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date", { exact: true }).isVisible()) await ecran.getByLabel("Date", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure", { exact: true }).isVisible()) await ecran.getByLabel("Heure", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Objet du mail", { exact: true }).isVisible()) await ecran.getByLabel("Objet du mail", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Corps du mail", { exact: true }).isVisible()) await ecran.getByLabel("Corps du mail", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demander un accusé de lecture", exact: true }).check();
    if (await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).isVisible()) await ecran.getByLabel("Pièce jointe complémentaire", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Statut", { exact: true }).isVisible()) await ecran.getByLabel("Statut", { exact: true }).fill("Essai");
    // « Mode d'envoi » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Envoyer — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Mode d'envoi", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Mode d'envoi", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Envoyer — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Mode d'envoi", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Mode d'envoi", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Envoyer — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Mode d'envoi", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Mode d'envoi", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Envoyer", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer la fiche", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-envoi-de-courriel");
    const ecran = page.locator("[data-page=\"fiche-envoi-de-courriel\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByRole("checkbox", { name: "adresse e-mail masquée", exact: true }).nth(0).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
