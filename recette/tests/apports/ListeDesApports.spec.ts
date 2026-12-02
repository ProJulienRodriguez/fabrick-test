import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Liste des apports » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apports › Liste des apports", { tag: ["@page-liste-des-apports"] }, () => {
  test("Administrateur — cas nominal", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports fictifs » : choisir une valeur dans la liste.
    // « Apports annulés » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Administrateur — règle APP-R29", { tag: ["@regle-APP-R29", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : La sélection effectuée contient des apports …. Confirmez-vous l'opération de ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle APP-R30", { tag: ["@regle-APP-R30", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : La sélection effectuée contient des apports …. Confirmez-vous l'opération de ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle APP-R31", { tag: ["@regle-APP-R31", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : La sélection effectuée contient des apports …. Confirmez-vous l'opération de ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle APP-R32", { tag: ["@regle-APP-R32", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("Apports La sélection effectuée contient des apports qui ont déjà fait l'objet d'une affectation aux transferts dans l'apurement SV8. Suppression impossible.", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle APP-R33", { tag: ["@regle-APP-R33", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports fictifs » : choisir une valeur dans la liste.
    // « Apports annulés » : choisir une valeur dans la liste.
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : La sélection effectuée contient des apports …. Confirmez-vous l'opération de ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle APP-R34", { tag: ["@regle-APP-R34", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("Aucune ligne sélectionnée dans la liste en cours", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle APP-R35", { tag: ["@regle-APP-R35", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Administrateur — règle APP-R36", { tag: ["@regle-APP-R36", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports fictifs » : choisir une valeur dans la liste.
    // « Apports annulés » : choisir une valeur dans la liste.
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : Le contrat associé à l'apport …] est bloqué par un autre poste. Le libérer pour supprimer cet apport.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle COM-R6", { tag: ["@depend-appelant", "@regle-COM-R6", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle COM-R37", { tag: ["@depend-appelant", "@regle-COM-R37", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La sélection possède des mouvements de contrepartie Suppression impossible", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle COM-R38", { tag: ["@depend-appelant", "@regle-COM-R38", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    await expect(page.getByText("La sélection possède des mouvements validés Suppression impossible", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Administrateur — règle COM-R1", { tag: ["@depend-appelant", "@regle-COM-R1", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — règle COM-R2", { tag: ["@depend-appelant", "@regle-COM-R2", "@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OPT_AdminSuppr").click();
    // Message attendu : Transfert N° … La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Administrateur — cas nominal (2)", { tag: ["@a-traduire"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Administrateur").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Zone viticole — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Zone viticole", exact: true }).click();
    await expect(page.locator("[data-page=\"mise-a-jour-de-la-zone\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Mise à jour rapide — cas nominal", { tag: ["@attend-L17"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Mise à jour rapide", exact: true }).click();
    await expect(page.locator("[data-page=\"mise-a-jour-rapide\"]").first()).toBeVisible();
    // Message d'erreur attendu.
  });

  test("Sélection rapide — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Sélection rapide", exact: true }).click();
    await expect(page.locator("[data-page=\"selection-rapide-2\"]").first()).toBeVisible();
  });

  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Autres filtres — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Autres filtres", exact: true }).click();
    await expect(page.locator("[data-page=\"filtre-apports\"]").first()).toBeVisible();
  });

  test("Nouveau (Inser) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-page=\"creation-apports\"]").first()).toBeVisible();
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'information attendu.
  });

  test("Nouveau (Inser) — règle APP-R37", { tag: ["@regle-APP-R37"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Inser) — règle APP-R38", { tag: ["@regle-APP-R38"] }, async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("link", { name: "Nouveau (Inser)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Modifier (Ctrl+M)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Supprimer (Suppr) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    // « Apports fictifs » : choisir une valeur dans la liste.
    // « Apports annulés » : choisir une valeur dans la liste.
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Supprimer (Suppr)", exact: true }).click();
    // Confirmation possible : « Oui » si elle s'affiche.
    const oui = page.getByRole("button", { name: "Oui", exact: true });
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    // Message d'information attendu.
    // Message d'information attendu.
    // Écriture attendue : suppression APPORTS.
    // Écriture attendue : modification APPORTS.
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer (Ctrl+P) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Imprimer (Ctrl+P)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Garder (Ctrl+G) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Garder (Ctrl+G)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).last().click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Consulter — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Consulter", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Tout Voir — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Tout Voir", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  // BtnOK est affiché ou masqué selon le mode d'ouverture de l'écran : ouvrir l'écran
  // dans le mode qui l'affiche, puis retirer `fixme`.
  test.fixme("Sélectionner — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-apports");
    const ecran = page.locator("[data-page=\"liste-des-apports\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Sélectionner", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });
});
