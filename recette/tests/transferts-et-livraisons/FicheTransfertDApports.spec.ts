import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche transfert d'apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Transferts et livraisons › Fiche transfert d'apports", { tag: ["@page-fiche-transfert-d-apports"] }, () => {
  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R1", { tag: ["@regle-TRA-R1"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    // « Libellé » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    // Le libellé est proposé par la fiche (GereLibelle, au choix de la date et du produit) : le vider pour le laisser vide.
    await ecran.getByLabel("Libellé", { exact: true }).fill("");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Libellé obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R2", { tag: ["@regle-TRA-R2"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type d'apport » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type d'apport obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R3", { tag: ["@regle-TRA-R3"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // La date de départ reçoit la date et l'heure du jour en création (RADAffiche_Local) : la vider pour la rendre incorrecte.
    await ecran.getByLabel("Date de départ", { exact: true }).fill("");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Date du transfert incorrecte", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R4", { tag: ["@regle-TRA-R4"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Site d'origine » laissé vide : la règle doit se déclencher.
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site d'origine obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R5", { tag: ["@regle-TRA-R5"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Site destination » laissé vide : la règle doit se déclencher.
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site de destination obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R6", { tag: ["@regle-TRA-R6"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Site d'origine » laissé vide : la règle doit se déclencher.
    // « Site destination » laissé vide : la règle doit se déclencher.
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Les sites d'origine et de destination doivent être différents", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R7", { tag: ["@regle-TRA-R7"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Produit obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R8", { tag: ["@regle-TRA-R8"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    // Actualiser_Feux l. 832-848 : le contrôle n'a lieu qu'avec un produit choisi ; le dernier produit de la liste
    // (jeu d'essai : produit 2) n'est apporté ni au site d'origine ni pour ce type d'apport.
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.last().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Produit non autorisé pour ce type d'apport!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R9", { tag: ["@attend-L0", "@regle-TRA-R9", "@jeu-essai"] }, async ({ page }) => {
    // Jeu d'essai : la règle vaut pour un produit solide (TypeMLV M ou S) ; les produits du jeu d'essai fictif
    // ont « 1 » et « 2 » : l'équipe ajoute un produit de cette nature, disponible au site d'origine.
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    // « Poids net » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Poids net obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R10", { tag: ["@attend-L0", "@regle-TRA-R10", "@jeu-essai"] }, async ({ page }) => {
    // Jeu d'essai : la règle vaut pour un produit solide (TypeMLV M ou S) ; les produits du jeu d'essai fictif
    // ont « 1 » et « 2 » : l'équipe ajoute un produit de cette nature, disponible au site d'origine.
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    // « Poids net » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le poids saisi est supérieur au poids disponible pour ce produit!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R11", { tag: ["@attend-L0", "@regle-TRA-R11", "@jeu-essai"] }, async ({ page }) => {
    // Jeu d'essai : la règle vaut pour un produit liquide (TypeMLV F, L ou V) ; les produits du jeu d'essai fictif
    // ont « 1 » et « 2 » : l'équipe ajoute un produit de cette nature, disponible au site d'origine.
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    // « Volume » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Volume obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R12", { tag: ["@attend-L0", "@regle-TRA-R12", "@jeu-essai"] }, async ({ page }) => {
    // Jeu d'essai : la règle vaut pour un produit liquide (TypeMLV F, L ou V) ; les produits du jeu d'essai fictif
    // ont « 1 » et « 2 » : l'équipe ajoute un produit de cette nature, disponible au site d'origine.
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    // « Volume » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    // « Produit » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Le volume saisi est supérieur au volume disponible pour ce produit!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R13", { tag: ["@regle-TRA-R13"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    // « Degré » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Degré obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R14", { tag: ["@regle-TRA-R14"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    // « Alcool pur » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Alcool puissance obligatoire!", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R15", { tag: ["@regle-TRA-R15"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    // « Numéro de timbre » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("N° de timbre absent", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle TRA-R16", { tag: ["@regle-TRA-R16"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    // « Numéro d'accompagnement » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("N° d'accompagnement absent", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R48", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R48"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Date de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R49", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R49"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : D.R.M de … … déjà déposée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R50", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R50"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Heure de l'opération non valide", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R51", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R51"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Libelle de l'opération non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R52", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R52"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type de l'opération non défini", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R53", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R53"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site apporteur non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R54", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R54"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R55", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R55"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produit saisi dans l'inventaire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R56", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R56"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Jour et mois de l'opération : … ne correspondent pas au paramétrage du jour et mois de manquant : …", "DateManquant"), "JJ/MM")].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R57", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R57"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en apport", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R58", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R58"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R59", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R59"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R60", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R60"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R61", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R61"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R62", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R62"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R63", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R63"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Fournisseur obligatoire en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R64", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R64"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R65", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R65"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R66", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R66"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Présence de produits en sortie non autorisé en achat", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R67", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R67"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R68", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R68"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R69", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R69"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site apporteur d'origine identique à celui de destination", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R70", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R70"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R71", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R71"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R72", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R72"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R73", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R73"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R74", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R74"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R75", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R75"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R76", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R76"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R77", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R77"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R78", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R78"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R79", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R79"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R80", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R80"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R81", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R81"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R82", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R82"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Le site apporteur : … ne contient pas de compteur alcoolique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R83", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R83"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R84", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R84"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index alcool après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R85", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R85"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    // « Transporteur » : choisir une valeur dans la liste.
    // « Recette des douanes » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de départ", { exact: true }).isVisible()) await ecran.getByLabel("Date de départ", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Observation", { exact: true }).isVisible()) await ecran.getByLabel("Observation", { exact: true }).fill("Essai");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Impression du transfert", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération du relogement entrée", exact: true }).check();
    if (await ecran.getByLabel("N° ticket", { exact: true }).isVisible()) await ecran.getByLabel("N° ticket", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date d'arrivée", { exact: true }).isVisible()) await ecran.getByLabel("Date d'arrivée", { exact: true }).fill("2026-01-01T12:00:00");
    if (await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Facture du transporteur reçue", exact: true }).check();
    if (await ecran.getByLabel("N° facture", { exact: true }).isVisible()) await ecran.getByLabel("N° facture", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Compteur alcoolique index volume après à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R86", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R86"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R87", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R87"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R88", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R88"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R89", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R89"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en entrée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R90", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R90"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R91", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R91"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R92", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R92"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R93", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R93"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en relogement sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R94", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R94"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R95", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R95"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R96", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R96"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Site apporteur de destination identique à celui d'origine", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R97", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R97"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Sous entrepositaire : '…' différent du sous entrepositaire externe : '…'.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle COM-R98", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R98"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R99", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R99"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R100", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R100"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Présence de produits en entrée non autorisé en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R101", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R101"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Aucun produits en sortie", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R102", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R102"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Client obligatoire en vente/CF", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R103", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R103"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro de timbre non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R104", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R104"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Numéro d'accompagnement non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R105", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R105"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type de sortie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R106", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R106"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("Type de régie non saisi", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    {
      const choix = ecran.getByLabel("Type d'apport", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Type d'apport", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site d'origine", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site d'origine", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    {
      const choix = ecran.getByLabel("Site destination", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Site destination", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    if (await ecran.getByLabel("Libellé", { exact: true }).isVisible()) await ecran.getByLabel("Libellé", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de timbre", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de timbre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accompagnement", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Poids net", { exact: true }).isVisible()) await ecran.getByLabel("Poids net", { exact: true }).fill("1");
    if (await ecran.getByLabel("Volume", { exact: true }).isVisible()) await ecran.getByLabel("Volume", { exact: true }).fill("1");
    if (await ecran.getByLabel("Degré", { exact: true }).isVisible()) await ecran.getByLabel("Degré", { exact: true }).fill("1");
    if (await ecran.getByLabel("Alcool pur", { exact: true }).isVisible()) await ecran.getByLabel("Alcool pur", { exact: true }).fill("1");
    {
      const choix = ecran.getByLabel("Produit", { exact: true }).locator('option:not([value=""])');
      if (await choix.count()) await ecran.getByLabel("Produit", { exact: true }).selectOption((await choix.first().getAttribute('value')) ?? '');
    }
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer la fiche", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-transfert-d-apports");
    const ecran = page.locator("[data-page=\"fiche-transfert-d-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
