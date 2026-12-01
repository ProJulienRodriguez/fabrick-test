import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche Apporteur » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Fiche Apporteur", { tag: ["@page-fiche-apporteur"] }, () => {
  test("Copier les informations de l'apporteur dans l'exploitation — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Copier les informations de l'apporteur dans l'exploitation", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Copier les informations de l'apporteur dans l'exploitation — règle APP2-R38", { tag: ["@regle-APP2-R38"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Copier les informations de l'apporteur dans l'exploitation", exact: true }).click();
    await expect(page.getByText("Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ?", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("@ATGP — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "@ATGP", exact: true }).click();
    await expect(page.locator("[data-page=\"liste-adresse-electronique-de-facturation\"]").first()).toBeVisible();
  });

  test("Ajouter — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"liste-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).last();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle APP2-R39", { tag: ["@regle-APP2-R39"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle APP2-R40", { tag: ["@regle-APP2-R40"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle COM-R37", { tag: ["@attend-L11", "@depend-appelant", "@regle-COM-R37"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("La sélection possède des mouvements de contrepartie Suppression impossible", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enlever — règle COM-R38", { tag: ["@attend-L11", "@depend-appelant", "@regle-COM-R38"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("La sélection possède des mouvements validés Suppression impossible", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enlever — règle COM-R6", { tag: ["@attend-L11", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — règle APP2-R41", { tag: ["@regle-APP2-R41"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enlever le contact", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Création d'un contact — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Création d'un contact", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contacts-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Création d'un contact — règle COM-R3", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Création d'un contact", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Création d'un contact — règle COM-R4", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Création d'un contact", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Création d'un contact — règle COM-R5", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Création d'un contact", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contacts-fiche\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("P.J. — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "P.J.", exact: true }).click();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("P.J. — règle APP2-R42", { tag: ["@hors-perimetre", "@regle-APP2-R42"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "P.J.", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("P.J. — règle APP2-R43", { tag: ["@hors-perimetre", "@regle-APP2-R43"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    await ecran.getByRole("button", { name: "P.J.", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).last();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer le mouvement", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contacts-fiche\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Consulter — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).nth(0).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Ajouter — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Ajouter un mouvement", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"liste-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Ajouter — cas nominal (3)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-page=\"liste-des-contacts\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Consulter — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).nth(1).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-de-l-historique-des-parts-fiche\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modifier — cas nominal (3)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier", exact: true }).nth(2).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-contacts-fiche\"]").first()).toBeVisible();
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Supprimer — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).last();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Mandat de facturation", exact: true }).check();
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer l'IBAN", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail des messages — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail des messages", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle APP2-R44", { tag: ["@regle-APP2-R44"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    // « Type » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur inactif", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Adhérent", exact: true }).check();
    // « Site apporteur » : choisir une valeur dans la liste.
    // « Distillerie apporteuse » : choisir une valeur dans la liste.
    // « Groupement » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'apporteur", exact: true }).check();
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Date de naissance", { exact: true }).isVisible()) await ecran.getByLabel("Date de naissance", { exact: true }).fill("2026-01-01");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nom de l'exploitation", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'exploitation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse 2", { exact: true }).nth(1).fill("Essai");
    // « Ville » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Code postal", { exact: true }).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("E-mail", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("E-mail", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Site internet", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Site internet", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Envoi par e-mailing à l'adresse de l'exploitation", exact: true }).check();
    if (await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 1", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone 2", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Téléphone portable", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Télécopie", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Télécopie", { exact: true }).nth(1).fill("Essai");
    // « Adresse de communication » : choisir une valeur dans la liste.
    // « Pays » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("N° CVI (EVV)", { exact: true }).isVisible()) await ecran.getByLabel("N° CVI (EVV)", { exact: true }).fill("Essai");
    // « Commune de déclaration » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Assujetti à la TVA", exact: true }).check();
    if (await ecran.getByLabel("Numéro TVA", { exact: true }).isVisible()) await ecran.getByLabel("Numéro TVA", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro d'accise", { exact: true }).isVisible()) await ecran.getByLabel("Numéro d'accise", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).isVisible()) await ecran.getByLabel("Numéro bouilleur de cru", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Numéro de SIRET", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de SIRET", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Rente", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Rente", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Demi-tarif", exact: true }).check();
    // « Secteur » : choisir une valeur dans la liste.
    // « Racine comptable » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de compte comptable", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de compte comptable", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de marc", exact: true }).check();
    // « Transporteur » : choisir une valeur dans la liste.
    // « Mode de règlement » : choisir une valeur dans la liste.
    if (await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Enrichissement", exact: true }).check();
    // « Mandat de facturation » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("Date du mandat", { exact: true }).isVisible()) await ecran.getByLabel("Date du mandat", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Matricule", { exact: true }).isVisible()) await ecran.getByLabel("Matricule", { exact: true }).fill("Essai");
    // « Dépôt » : choisir une valeur dans la liste.
    // « Courtier » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Registre du commerce", { exact: true }).isVisible()) await ecran.getByLabel("Registre du commerce", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur partiel", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur de lies", exact: true }).check();
    if (await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Apporteur faisant partie d'un groupement mais apportant en direct et en totalité", exact: true }).check();
    if (await ecran.getByLabel("Lieu service des impôts", { exact: true }).isVisible()) await ecran.getByLabel("Lieu service des impôts", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).isVisible()) await ecran.getByLabel("Adresse électronique de facturation", { exact: true }).fill("Essai");
    // « Zone viticole » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Date d'adhésion", { exact: true }).isVisible()) await ecran.getByLabel("Date d'adhésion", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Date de fin d'engagement", { exact: true }).isVisible()) await ecran.getByLabel("Date de fin d'engagement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Nombre :", { exact: true }).isVisible()) await ecran.getByLabel("Nombre :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Valorisation :", { exact: true }).isVisible()) await ecran.getByLabel("Valorisation :", { exact: true }).fill("1");
    if (await ecran.getByLabel("Code", { exact: true }).isVisible()) await ecran.getByLabel("Code", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Raison sociale", { exact: true }).isVisible()) await ecran.getByLabel("Raison sociale", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Date de mise à jour", { exact: true }).isVisible()) await ecran.getByLabel("Date de mise à jour", { exact: true }).fill("2026-01-01T12:00:00");
    // Complété (valeur à saisir, jeu d'essai apporteurs.sql) : le matricule de l'apporteur 150, déjà utilisé
    // (Actualiser_Feux, contrôle du matricule en double).
    await ecran.getByLabel("Matricule", { exact: true }).fill("MAT-ESSAI-150");
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    // Message attendu : Matricule : … déjà utilisé par l'apporteur … ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer la fiche", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-page=\"fiche-apporteur\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Nom", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
