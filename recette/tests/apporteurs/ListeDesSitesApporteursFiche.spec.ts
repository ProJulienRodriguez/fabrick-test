import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche site apporteur » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Fiche site apporteur", { tag: ["@page-liste-des-sites-apporteurs-fiche"] }, () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ajouter — règle COM-R3", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R4", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajouter — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Ajouter", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Enlever — cas nominal", { tag: ["@attend-L18"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    // Complété : ouverte en création, la fiche n'a aucun sous-entrepositaire (MAJ_SOUS_ENTREPOSITAIRES : site > 0) et
    // Supprimer_Selection ne fait rien sans ligne choisie. La fiche est refermée, puis le site d'essai SITE-ESSAI-100
    // (jeu d'essai apporteurs.sql, trois sous-entrepositaires) est ouvert en modification.
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    const liste = page.locator("[data-page=\"liste-des-sites-apporteurs\"]");
    await liste.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").filter({ hasText: "SITE-ESSAI-100" }).click();
    await liste.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
    await expect(ecran.locator("tbody tr").first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code apport" }) }).locator("tbody tr").isVisible()) await ecran.locator("table").filter({ has: page.getByRole("columnheader", { name: "Code apport" }) }).locator("tbody tr").fill("Essai");
    if (await ecran.getByLabel("Nom du site", { exact: true }).isVisible()) await ecran.getByLabel("Nom du site", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Génération des relogements en entrée", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Génération des relogements en entrée", exact: true }).check();
    if (await ecran.getByLabel("Code FranceAgriMer", { exact: true }).isVisible()) await ecran.getByLabel("Code FranceAgriMer", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de groupe FranceAgriMer", { exact: true }).isVisible()) await ecran.getByLabel("N° de groupe FranceAgriMer", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code INSEE", { exact: true }).isVisible()) await ecran.getByLabel("Code INSEE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code APE", { exact: true }).isVisible()) await ecran.getByLabel("Code APE", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code PPMCVI", { exact: true }).isVisible()) await ecran.getByLabel("Code PPMCVI", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    // « Recette douane » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Banque » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Écriture attendue : suppression SOUS_ENTREPOSITAIRES.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle APP2-R50", { tag: ["@regle-APP2-R50"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    // Complété : ouverte en création, la fiche n'a aucun sous-entrepositaire (MAJ_SOUS_ENTREPOSITAIRES : site > 0) et
    // Supprimer_Selection ne pose la question [APP2-R50] qu'avec une ligne choisie. La fiche est refermée, puis le site
    // d'essai SITE-ESSAI-100 (jeu d'essai apporteurs.sql, trois sous-entrepositaires) est ouvert en modification.
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    const liste = page.locator("[data-page=\"liste-des-sites-apporteurs\"]");
    await liste.locator("table").filter({ has: page.getByRole("columnheader", { name: "Identifiant" }) }).locator("tbody tr").filter({ hasText: "SITE-ESSAI-100" }).click();
    await liste.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
    await expect(ecran.locator("tbody tr").first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Logo du site : aucun logo chargé, choisir une imageAucun logo chargé — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Logo du site : aucun logo chargé, choisir une image", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Ajouter un logo", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le logo", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Consulter — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-sous-entrepositaires-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-page=\"liste-des-sites-apporteurs\"]").getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-sites-apporteurs-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
