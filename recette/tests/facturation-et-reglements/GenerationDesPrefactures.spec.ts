import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Génération des préfactures » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Facturation et règlements › Génération des préfactures", { tag: ["@page-generation-des-prefactures"] }, () => {
  test("Sélection sur apporteurs — cas nominal", { tag: ["@attend-L5"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apporteurs\"]").first()).toBeVisible();
  });

  test("Visualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Saisie complète des apports (controles_champs l. 238) : date de génération, type d'apport, site (ComptabilitéParSIte = 1 au jeu d'essai).
    await ecran.getByLabel("Date de génération", { exact: true }).fill("2025-10-06");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeEnabled();
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    // Message d'information attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Visualiser — règle FR-R7", { tag: ["@attend-L11", "@regle-FR-R7"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Apport sur un type d'apporteur individuel. Sélection non valide.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R8", { tag: ["@attend-L11", "@regle-FR-R8"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Apports sur un type d'apporteur Groupement/Cave et Adhérent groupement/cave. Sélection non valide.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R9", { tag: ["@regle-FR-R9"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Génération sur les collectes (nType_generation = 1, menu « Génération des préfactures de collecte ») : la règle n'existe qu'en collecte.
    await ecran.getByRole("radio", { name: "Sur les collectes", exact: true }).check();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 222) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Produit de paiement non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R10", { tag: ["@attend-L14", "@regle-FR-R10"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R11", { tag: ["@regle-FR-R11"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    // « Date de génération » laissé vide : la règle doit se déclencher.
    // La date de génération est préremplie à l'ouverture (Date de génération = gdate) : elle est vidée.
    await ecran.getByLabel("Date de génération", { exact: true }).fill("");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 238) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R12", { tag: ["@regle-FR-R12"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Génération sur les collectes (nType_generation = 1, menu « Génération des préfactures de collecte ») : la règle n'existe qu'en collecte.
    await ecran.getByRole("radio", { name: "Sur les collectes", exact: true }).check();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    // « Date de règlement » laissé vide : la règle doit se déclencher.
    // La date de règlement est préremplie à l'ouverture (Date de règlement = gdate) : elle est vidée.
    await ecran.getByLabel("Date de règlement", { exact: true }).fill("");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 222) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Date de règlement non sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R13", { tag: ["@regle-FR-R13"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    // « Date de génération » laissé vide : la règle doit se déclencher.
    // La date de génération est préremplie à l'ouverture (Date de génération = gdate) : elle est vidée.
    await ecran.getByLabel("Date de génération", { exact: true }).fill("");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 238) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Date de génération non sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R14", { tag: ["@regle-FR-R14"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    // « Type d'apport » laissé vide : la règle doit se déclencher.
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 238) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Type d'apport non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R15", { tag: ["@regle-FR-R15"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    // « Site d'apport » laissé vide : la règle doit se déclencher.
    // Saisie incomplète : « Visualiser » reste grisé (Visualiser..Grisé, controles_champs l. 238, ComptabilitéParSIte = 1 au jeu d'essai) ; le contrôle est provoqué par « Actualiser » (Actualiser_Feux).
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.getByRole("button", { name: "Visualiser", exact: true })).toBeDisabled();
    await expect(page.getByText("Site d'apport non sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R16", { tag: ["@attend-L11", "@regle-FR-R16"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Aucune préfacture à générer", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R17", { tag: ["@attend-L11", "@regle-FR-R17"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Toutes les préfactures sont en erreur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R18", { tag: ["@attend-L11", "@regle-FR-R18"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Présence de préfactures en erreur", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle FR-R19", { tag: ["@regle-FR-R19"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("Visualisation des préfactures non lancée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Visualiser — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Visualiser", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Annuler la sélection — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Annuler la sélection", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Sélection sur Produits de paiement — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-produits-de-paiement\"]").first()).toBeVisible();
  });

  test("Sélection sur apports — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection sur apporteurs", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-apports\"]").first()).toBeVisible();
  });

  test("Image_Apercu — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Aperçu", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Image_Apercu — règle COM-R201", { tag: ["@depend-appelant", "@regle-COM-R201"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Marcs et lies » : choisir une valeur dans la liste.
    // « Produit de paiement : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Produit de paiement", { exact: true }).isVisible()) await ecran.getByLabel("Produit de paiement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de génération", { exact: true }).isVisible()) await ecran.getByLabel("Date de génération", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(0).fill("Essai");
    // « Apports de la sélection » : choisir une valeur dans la liste.
    // « Sans les répartitions » : choisir une valeur dans la liste.
    // « Apports déjà facturés compris » : choisir une valeur dans la liste.
    // « Une ligne par apport » : choisir une valeur dans la liste.
    // « Groupement ou cave » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date de règlement", { exact: true }).fill("2026-01-01");
    // « Type d'apport » : choisir une valeur dans la liste.
    // « Apports de la sélection » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Imprimer une ligne par produit de la sélection Produit paiement", exact: true }).check();
    // « Type de facturation » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Déduire la collecte", exact: true }).check();
    if (await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Titre des préfactures", { exact: true }).nth(1).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Aperçu", exact: true }).click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Aperçu de toutes les préfactures — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Aperçu de toutes les préfactures", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Valider — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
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

  test("Valider — règle FR-R20", { tag: ["@attend-L11", "@regle-FR-R20"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider la génération", exact: true }).click();
    await expect(page.getByText("Confirmez-vous la génération des préfactures ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/generation-des-prefactures");
    const ecran = page.locator("[data-page=\"generation-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
