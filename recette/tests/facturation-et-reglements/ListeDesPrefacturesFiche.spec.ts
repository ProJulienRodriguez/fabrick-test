import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche préfacture » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Facturation et règlements › Fiche préfacture", { tag: ["@page-liste-des-prefactures-fiche"] }, () => {
  test("Actualiser la TVA — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R294", { tag: ["@depend-appelant", "@regle-COM-R294"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Type de préfacture non renseigné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R295", { tag: ["@depend-appelant", "@regle-COM-R295"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Campagne non renseignée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R296", { tag: ["@depend-appelant", "@regle-COM-R296"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    // « Date préfacture » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Date de préfacture non renseignée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R297", { tag: ["@depend-appelant", "@regle-COM-R297"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Apporteur non renseigné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R298", { tag: ["@depend-appelant", "@regle-COM-R298"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Aucune ligne de produit dans la préfacture", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R299", { tag: ["@depend-appelant", "@regle-COM-R299"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R300", { tag: ["@depend-appelant", "@regle-COM-R300"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("Montant TTC à 0", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R301", { tag: ["@depend-appelant", "@regle-COM-R301"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    // Message attendu : Montant HT (…) différent du montant collecte (…).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R302", { tag: ["@depend-appelant", "@regle-COM-R302"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("La collecte a déjà générée une préfacture", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Actualiser la TVA — règle COM-R303", { tag: ["@depend-appelant", "@regle-COM-R303"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    await ecran.getByRole("button", { name: "Actualiser la TVA", exact: true }).click();
    await expect(page.getByText("La préfacture a déjà été facturée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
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

  test("Edition préfacture — règle COM-R190", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R190"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R192", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R192"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Référence : … inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R3", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R4", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R5", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R201", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R201"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R202", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R202"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Confirmez-vous le passage de … préfactures en factures ? Total H.T= … € Total T.V.A= … € Total T.T.C= … €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R203", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R203"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] …:maGestionFeux:tabElements…:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R204", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R204"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R205", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R205"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    // « Nom » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R206", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R206"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R127", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R128", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R129", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R130", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R131", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R132", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R133", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    // « Nom » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R134", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R135", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R136", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R137", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R138", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R208", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R208"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : … E-Mail : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R181", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R181"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R209", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R209"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le répertoire : … est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R210", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R210"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : … Création du répertoire : … échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R211", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R211"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : Le répertoire : …_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R212", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R212"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : … Création du répertoire : …_SM échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R213", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R213"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    // « Nom » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : … Création du fichier détail de mailing échoué ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition préfacture — règle COM-R214", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R214"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Edition préfacture", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition facture — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("N° préfacture", { exact: true }).isVisible()) await ecran.getByLabel("N° préfacture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date préfacture", { exact: true }).isVisible()) await ecran.getByLabel("Date préfacture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Numéro facture", { exact: true }).isVisible()) await ecran.getByLabel("Numéro facture", { exact: true }).fill("1");
    if (await ecran.getByLabel("Date facture", { exact: true }).isVisible()) await ecran.getByLabel("Date facture", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nom", { exact: true }).isVisible()) await ecran.getByLabel("Nom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Prénom", { exact: true }).isVisible()) await ecran.getByLabel("Prénom", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("En-tête", { exact: true }).isVisible()) await ecran.getByLabel("En-tête", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Pied", { exact: true }).isVisible()) await ecran.getByLabel("Pied", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date règlement", { exact: true }).isVisible()) await ecran.getByLabel("Date règlement", { exact: true }).fill("2026-01-01");
    // « Mode règlement » : choisir une valeur dans la liste.
    // « Apporteur : choix dans la liste » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Apporteur", { exact: true }).isVisible()) await ecran.getByLabel("Apporteur", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Destination groupement", exact: true }).check();
    if (await ecran.getByLabel("Titre", { exact: true }).isVisible()) await ecran.getByLabel("Titre", { exact: true }).fill("Essai");
    // « Site d'apport » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Edition facture", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Dialogue attendu : avertissement (à vérifier).
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : création FACTURES_ENTETES.
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Ajouter — cas nominal", { tag: ["@attend-L14"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-des-produits-de-paiement\"]").first()).toBeVisible();
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Descendre la ligne sélectionnée", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Bouton — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Monter la ligne sélectionnée", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", { tag: ["@attend-L14", "@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    await page.locator("[data-page=\"liste-des-prefactures\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-prefactures-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "N° ligne" }) }).locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
