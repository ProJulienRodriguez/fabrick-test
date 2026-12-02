import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « DTI + » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations réglementaires › DTI +", { tag: ["@page-dti"] }, () => {
  test("Mise à jour des données Gamma — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Mise à jour des données Gamma" }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // Enregistrer_la_saisie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Enregistrer la saisie — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer la saisie" }).click();
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  // Enregistrer_la_saisie est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Enregistrer la saisie — règle COM-R253", { tag: ["@depend-appelant", "@regle-COM-R253"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer la saisie" }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Ouvrir un fichier" }).click();
    // Message d'information attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Ouvrir un fichier — règle COM-R254", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R254"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Ouvrir un fichier" }).click();
    await expect(page.getByText("Le fichier à ouvrir n'est pas un fichier DTI+", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ouvrir un fichier — règle COM-R256", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R256"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Ouvrir un fichier" }).click();
    await expect(page.getByText("Type de document inconnu", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Prodou@ne — cas nominal", { tag: ["@hors-perimetre"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Prodou@ne", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Image4 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir le transporteur", exact: true }).click();
    await expect(page.locator("[data-page=\"popup\"]").first()).toBeVisible();
  });

  test("Image3 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir le lieu de livraison", exact: true }).click();
    await expect(page.locator("[data-page=\"popup\"]").first()).toBeVisible();
  });

  test("Image2 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir le destinataire", exact: true }).click();
    await expect(page.locator("[data-page=\"popup\"]").first()).toBeVisible();
  });

  test("Image1 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir l'expéditeur", exact: true }).click();
    await expect(page.locator("[data-page=\"popup\"]").first()).toBeVisible();
  });

  test("Image5 — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir le représentant fiscal", exact: true }).click();
    await expect(page.locator("[data-page=\"popup\"]").first()).toBeVisible();
  });

  test("Bouton — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Codes de manipulation…", exact: true }).click();
    await expect(page.locator("[data-page=\"multi-sel\"]").first()).toBeVisible();
  });

  test("Sortir (Echap) — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sortir (Echap)", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle COM-R257", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R257"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("16 · Date d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("16 · Date d'expédition", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).isVisible()) await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Type de garant", { exact: true }).isVisible()) await ecran.getByLabel("Type de garant", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Organisateur du transport", { exact: true }).isVisible()) await ecran.getByLabel("Organisateur du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Type de destination", { exact: true }).isVisible()) await ecran.getByLabel("Type de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Sceaux", { exact: true }).isVisible()) await ecran.getByLabel("Sceaux", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("17 · Durée du transport", { exact: true }).isVisible()) await ecran.getByLabel("17 · Durée du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Code postal du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ville du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Ville du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Pays du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Pays du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("13 · Pays de destination", { exact: true }).isVisible()) await ecran.getByLabel("13 · Pays de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("10 · Garantie", { exact: true }).isVisible()) await ecran.getByLabel("10 · Garantie", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).isVisible()) await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).fill("1");
    if (await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).isVisible()) await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).fill("1");
    // « 3 · N° de référence » laissé vide : la règle doit se déclencher.
    if (await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).isVisible()) await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Date d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Date d'enlèvement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Heure d'enlèvement", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).fill("1");
    if (await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(4).fill("Essai");
    // « Type de circulation » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nombre", { exact: true }).isVisible()) await ecran.getByLabel("Nombre", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).check();
    if (await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).isVisible()) await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).fill("Essai");
    // « Type de document » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("Le numéro de référence ne peux pas contenir le caractère '/'.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R258", { tag: ["@depend-appelant", "@regle-COM-R258"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R259", { tag: ["@depend-appelant", "@regle-COM-R259"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle COM-R260", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R260"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R261", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R261"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La saisie des champs en rouge est obligatoire.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R262", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R262"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La durée de Transport n'est pas au bon format .(Hnn ou Dnn)", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R263", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R263"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La durée de Transport n'est pas au bon format .(Hnn ou Dnn)", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R264", { tag: ["@depend-appelant", "@regle-COM-R264"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // Message attendu : L'adresse de … est incorrecte Un nom de rue doit être saisi.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Valider — règle COM-R265", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R265"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("16 · Date d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("16 · Date d'expédition", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).isVisible()) await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Type de garant", { exact: true }).isVisible()) await ecran.getByLabel("Type de garant", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Organisateur du transport", { exact: true }).isVisible()) await ecran.getByLabel("Organisateur du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Type de destination", { exact: true }).isVisible()) await ecran.getByLabel("Type de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Sceaux", { exact: true }).isVisible()) await ecran.getByLabel("Sceaux", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("17 · Durée du transport", { exact: true }).isVisible()) await ecran.getByLabel("17 · Durée du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Code postal du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ville du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Ville du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Pays du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Pays du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("13 · Pays de destination", { exact: true }).isVisible()) await ecran.getByLabel("13 · Pays de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("10 · Garantie", { exact: true }).isVisible()) await ecran.getByLabel("10 · Garantie", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).isVisible()) await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).fill("1");
    if (await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).isVisible()) await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).fill("1");
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    if (await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).isVisible()) await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Date d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Date d'enlèvement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Heure d'enlèvement", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).fill("1");
    if (await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(4).fill("Essai");
    // « Type de circulation » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nombre", { exact: true }).isVisible()) await ecran.getByLabel("Nombre", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).check();
    if (await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).isVisible()) await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).fill("Essai");
    // « Type de document » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("Le pays d'origine est obligatoire pour les vins importés", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R266", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R266"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("16 · Date d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("16 · Date d'expédition", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).isVisible()) await ecran.getByLabel("6 · Date de la facture / du BL", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Type de garant", { exact: true }).isVisible()) await ecran.getByLabel("Type de garant", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations complémentaires sur le transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Informations sur les scellés du moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("N° de TVA du transporteur", { exact: true }).fill("1");
    if (await ecran.getByLabel("Organisateur du transport", { exact: true }).isVisible()) await ecran.getByLabel("Organisateur du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Type de destination", { exact: true }).isVisible()) await ecran.getByLabel("Type de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Sceaux", { exact: true }).isVisible()) await ecran.getByLabel("Sceaux", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Immatriculation", { exact: true }).isVisible()) await ecran.getByLabel("Immatriculation", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Moyen de transport", { exact: true }).isVisible()) await ecran.getByLabel("Moyen de transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("17 · Durée du transport", { exact: true }).isVisible()) await ecran.getByLabel("17 · Durée du transport", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("15 · Lieu d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(2).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(3).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(3).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Nom ou raison sociale du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Code postal du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Complément d'adresse du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Ville du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Ville du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Pays du transporteur", { exact: true }).isVisible()) await ecran.getByLabel("Pays du transporteur", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("13 · Pays de destination", { exact: true }).isVisible()) await ecran.getByLabel("13 · Pays de destination", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("12 · Pays d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("10 · Garantie", { exact: true }).isVisible()) await ecran.getByLabel("10 · Garantie", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(2).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(2).fill("Essai");
    if (await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).isVisible()) await ecran.getByLabel("5 · N° de facture / N° de BL", { exact: true }).fill("1");
    if (await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).isVisible()) await ecran.getByLabel("4 · N° d'accise du destinataire", { exact: true }).fill("1");
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    if (await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).isVisible()) await ecran.getByLabel("2 · N° d'accise de l'expéditeur", { exact: true }).fill("1");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(1).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(1).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(1).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° de TVA", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("Nom ou raison sociale", { exact: true }).nth(0).fill("Essai");
    if (await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).isVisible()) await ecran.getByLabel("N° d'accise", { exact: true }).nth(0).fill("1");
    if (await ecran.getByLabel("Date d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Date d'enlèvement", { exact: true }).fill("2026-01-01");
    if (await ecran.getByLabel("Heure d'enlèvement", { exact: true }).isVisible()) await ecran.getByLabel("Heure d'enlèvement", { exact: true }).fill("12:00");
    if (await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'exportation", { exact: true }).fill("1");
    if (await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).isVisible()) await ecran.getByLabel("Nom de l'autorité compétente", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Complément d'adresse", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Ville", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Ville", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Pays", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Pays", { exact: true }).nth(4).fill("Essai");
    if (await ecran.getByLabel("Code postal", { exact: true }).nth(4).isVisible()) await ecran.getByLabel("Code postal", { exact: true }).nth(4).fill("Essai");
    // « Type de circulation » : choisir une valeur dans la liste.
    if (await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).isVisible()) await ecran.getByLabel("Numéro de référence du bureau d'expédition", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Nombre", { exact: true }).isVisible()) await ecran.getByLabel("Nombre", { exact: true }).fill("1");
    if (await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).isVisible()) await ecran.getByRole("checkbox", { name: "Procédure de secours", exact: true }).check();
    if (await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).isVisible()) await ecran.getByLabel("Indiquez le chemin et le nom du fichier", { exact: true }).fill("Essai");
    // « Type de document » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("La quantité doit être positive pour chaque produit", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R269", { tag: ["@attend-L2", "@depend-appelant", "@regle-COM-R269"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(page.getByText("Le document n'a pas pu être créé.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Valider — règle COM-R270", { tag: ["@depend-appelant", "@regle-COM-R270"] }, async ({ page }) => {
    await page.goto("/#/dti");
    const ecran = page.locator("[data-page=\"dti\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("3 · N° de référence", { exact: true }).isVisible()) await ecran.getByLabel("3 · N° de référence", { exact: true }).fill("1");
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });
});
