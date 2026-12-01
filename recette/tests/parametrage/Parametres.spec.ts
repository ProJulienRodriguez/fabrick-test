import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Paramètres » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Paramétrage › Paramètres", { tag: ["@page-parametres"] }, () => {
  // Jeu d'essai : aucun paramètre « imprimante des états » (sélecteur d'imprimante) ; le seul sélecteur
  // du jeu d'essai (« Essai 2 ») n'ouvre pas le choix d'imprimante. Donnée à fournir par l'équipe.
  test("Selecteur_Repertoire — cas nominal", { tag: ["@attend-L20", "@jeu-essai"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Choisir l'imprimante des états", exact: true }).click();
    await expect(page.locator("[data-page=\"choix-imprimante\"]").first()).toBeVisible();
  });

  test("OK — cas nominal", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification SYS_PARAMS_VALEURS.
    // Écriture attendue : création SYS_PARAMS_VALEURS.
  });

  test("OK — règle COM-R279", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R279"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK — règle COM-R280", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R280"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Cle : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R281", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R281"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Cle : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R282", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R282"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Cle : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R283", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R283"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R284", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R284"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … doit être un booléen (0,1).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R285", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R285"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … doit être numérique.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R286", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R286"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme nombre de décimale(s) : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R287", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R287"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R288", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R288"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R289", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R289"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … doit être une date.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R290", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R290"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R291", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R291"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R127", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R127"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R128", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R128"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R129", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R129"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R134", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R134"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R135", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R135"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R137", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R137"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne minimum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("OK — règle COM-R138", { tag: ["@attend-L0", "@depend-appelant", "@regle-COM-R138"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).isVisible()) await ecran.getByLabel("Aide affichée pour ce paramètre", { exact: true }).fill("Essai");
    // « Type de paramètres » : choisir une valeur dans la liste.
    await ecran.getByRole("button", { name: "OK", exact: true }).click();
    // Message attendu : Le paramètre … a comme borne maximum : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Valeur par défaut — cas nominal", async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valeur par défaut", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail du paramètre — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/parametres");
    const ecran = page.locator("[data-page=\"parametres\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByLabel("Famille", { exact: true }).first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail du paramètre", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-du-parametre\"]").first()).toBeVisible();
  });
});
