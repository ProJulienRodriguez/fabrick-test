import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des préfactures » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Facturation et règlements › Liste des préfactures", { tag: ["@page-liste-des-prefactures"] }, () => {
  test("Edition de la liste — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Edition de la liste", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Edition des préfactures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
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
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Edition des préfactures — règle COM-R190", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R190"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R192", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R192"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Référence : … inconnue !.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R3", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R4", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R5", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R201", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R201"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    await expect(page.getByText("Mot de passe RGPD incorrect", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R202", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R202"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Confirmez-vous le passage de … préfactures en factures ? Total H.T= … € Total T.V.A= … € Total T.T.C= … €.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R203", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R203"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] …:maGestionFeux:tabElements…:sMessage].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R204", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R204"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Préfacture N ° …:NUM_PREFACTURE] déjà facturée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R205", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R205"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    await expect(page.getByText("Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R206", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R206"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    await expect(page.getByText("Aucune Préfacture ne correspond à la sélection", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R127", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R128", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R129", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R130", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R130"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R131", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R131"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R132", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R132"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R133", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R133"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R134", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R135", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R136", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R136"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R137", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R138", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R208", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R208"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : … E-Mail : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R209", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R209"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le répertoire : … est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R210", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R210"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : … Création du répertoire : … échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R211", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R211"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : Le répertoire : …_SM est en cours d'utilisation. génération annulée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R212", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R212"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : … Création du répertoire : …_SM échouée ! ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R213", { tag: ["@hors-perimetre", "@depend-appelant", "@regle-COM-R213"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : … Création du fichier détail de mailing échoué ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des préfactures — règle COM-R214", { tag: ["@attend-L20", "@depend-appelant", "@regle-COM-R214"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des préfactures", exact: true }).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Edition des factures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Édition des factures", exact: true }).click();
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

  test("Edition des factures — règle COM-R181", { tag: ["@depend-appelant", "@regle-COM-R181"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Édition des factures", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Réédition des factures — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Réédition des factures", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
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
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-prefactures-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nouveau (Inser) — règle FR-R21", { tag: ["@regle-FR-R21"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R1", { tag: ["@depend-appelant", "@regle-COM-R1"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R2", { tag: ["@depend-appelant", "@regle-COM-R2"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle COM-R6", { tag: ["@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-prefactures-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Modifier (Ctrl+M) — règle FR-R22", { tag: ["@regle-FR-R22"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // [FR-R22] ne vaut que sans ligne choisie (TableSelectOccurrence = 0) : Ctrl+clic retire la ligne de la sélection.
    if (await ligne.isVisible()) await ligne.click({ modifiers: ["ControlOrMeta"] });
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — règle FR-R23", { tag: ["@regle-FR-R23"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    // Liste chargée (jeu d'essai : plus de 1 000 préfactures non facturées de la campagne en cours).
    await ligne.waitFor({ state: 'visible' });
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    // [FR-R23] 1 000 lignes choisies ou plus : tout choisir (Ctrl+A dans la table d'origine).
    await ligne.press('Control+a');
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message attendu : Vous avez demandé à passer en modification sur … fiche(s). Cette opération peut être relativement longue.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression sNomFic.
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle FR-R24", { tag: ["@attend-L0", "@regle-FR-R24"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Supprimer (Suppr) — règle FR-R25", { tag: ["@regle-FR-R25"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", { tag: ["@attend-L0", "@attend-L20", "@attend-L9"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Campagne » : choisir une valeur dans la liste.
    // « Type » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("link", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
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
    // Dialogue attendu : Avertissement (à vérifier).
    // Écriture attendue : modification EMAILING_ENTETE.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).last().click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"liste-des-prefactures-fiche\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-prefactures");
    const ecran = page.locator("[data-page=\"liste-des-prefactures\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
