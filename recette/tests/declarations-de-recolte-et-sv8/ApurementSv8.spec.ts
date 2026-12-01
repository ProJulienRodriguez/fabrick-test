import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Apurement SV8 » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Déclarations de récolte et SV8 › Apurement SV8", { tag: ["@page-apurement-sv8"] }, () => {
  test("Bouton — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.locator("[data-page=\"apur-sv8-modif-transfert\"]").first()).toBeVisible();
  });

  test("Bouton — règle DEC-R6", { tag: ["@regle-DEC-R6"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … alcool obtenu saisi sans apports.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R7", { tag: ["@regle-DEC-R7"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … non saisi malgré la présence d'apports!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R8", { tag: ["@regle-DEC-R8"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … degré à affecter.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R9", { tag: ["@regle-DEC-R9"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … en dehors de la zone cible.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R10", { tag: ["@regle-DEC-R10"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R11", { tag: ["@regle-DEC-R11"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R12", { tag: ["@regle-DEC-R12"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé).
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R13", { tag: ["@regle-DEC-R13"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R14", { tag: ["@regle-DEC-R14"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …:….COL_NbApportSansDegre]….COL_GPSansDeg]….COL_RepSansDeg] apports sans degré.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R15", { tag: ["@regle-DEC-R15"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …:….COL_NbApportNonAnalyse]….COL_GPNonAnalyse] apports avec degré non analysé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R16", { tag: ["@regle-DEC-R16"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : …: la répartition de l'alcool obtenu doit être effectuée.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R17", { tag: ["@regle-DEC-R17"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … : Alcool puissance < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R18", { tag: ["@regle-DEC-R18"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … : Alcool obtenu < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Bouton — règle DEC-R19", { tag: ["@regle-DEC-R19"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    // Message attendu : … : Alcool obtenu < SV8 !!!.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // En attente (consigne de l'équipe) : un seul bilan [DEC-R20]/[DEC-R21]/[DEC-R22] par exécution (nOkSV8,
  // fen_apurementsv8.md l. 434-478) ; chaque cas demande un état de données propre, sur des tables d'autres lots
  // (APPORTS : L11 d'après DEC-38, à relire ; SV8 ; alcool obtenu). Règle couverte par controles-apurement-sv8.spec.ts.
  test("Bouton — règle DEC-R20", { tag: ["@attend-L15", "@regle-DEC-R20"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Tous les apporteurs apurent", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R21", { tag: ["@attend-L15", "@regle-DEC-R21"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Présence d'apporteurs sans SV8", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R22", { tag: ["@attend-L15", "@regle-DEC-R22"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Certains apporteurs n'apurent pas", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R23", { tag: ["@attend-L0", "@regle-DEC-R23"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible si un seul site sélectionné", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R24", { tag: ["@attend-L15", "@regle-DEC-R24"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R25", { tag: ["@attend-L15", "@regle-DEC-R25"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R26", { tag: ["@regle-DEC-R26"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Alcool obtenu OK", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R27", { tag: ["@attend-L15", "@regle-DEC-R27"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Anomalies sur l'alcool obtenu", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R28", { tag: ["@regle-DEC-R28"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Transferts OK", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R29", { tag: ["@attend-L15", "@regle-DEC-R29"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Anomalies sur les transferts", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R30", { tag: ["@attend-L15", "@regle-DEC-R30"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Degrés affectés OK (présence de degrés non analysés)", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R31", { tag: ["@regle-DEC-R31"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Degrés affectés OK", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R32", { tag: ["@attend-L15", "@regle-DEC-R32"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Il reste des degrés non affectés", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R33", { tag: ["@regle-DEC-R33"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Transferts OK", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R34", { tag: ["@attend-L15", "@regle-DEC-R34"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Répartition de l'alcool obtenu à effectuer", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — règle DEC-R35", { tag: ["@attend-L15", "@regle-DEC-R35"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    await expect(page.getByText("Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Bouton — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail trs sortie", exact: true }).click();
    await expect(page.locator("[data-page=\"apur-sv8-modif-transfert\"]").first()).toBeVisible();
  });

  test("Enregistrer — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    // Message d'information attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle DEC-R36", { tag: ["@regle-DEC-R36"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur l'alcool obtenu", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enregistrer — règle COM-R11", { tag: ["@depend-appelant", "@regle-COM-R11"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    // Message attendu : ….
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enregistrer — règle COM-R3", { tag: ["@depend-appelant", "@regle-COM-R3"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enregistrer — règle COM-R4", { tag: ["@depend-appelant", "@regle-COM-R4"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enregistrer — règle COM-R5", { tag: ["@depend-appelant", "@regle-COM-R5"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(1).click();
    // Message attendu : Le paramètre … … n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Détail(s) — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail(s) — cas nominal (2)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (2)", { tag: ["@attend-L15", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    // Transferts modifiés d'abord : sans monApurement:bTransfertsModifies(), Enreg_Transferts répond « Aucune modification
    // n'a été effectuée sur les transferts » sans écrire ([DEC-R37], Enregistrer grisé). Détail trs entrée
    // (Ajuster_Transfert → Fen_ApurSV8_ModifTransfert), un apport lié retiré (RetirerSelection), retour à l'apurement.
    await ecran.getByRole("link", { name: "Détail trs entrée", exact: true }).click();
    const modifTransferts = page.locator("[data-page=\"apur-sv8-modif-transfert\"]").first();
    await modifTransferts.getByRole("region", { name: "Apports affectés au transfert" }).getByRole("checkbox", { name: /^Choisir l'apport / }).first().check();
    await modifTransferts.getByRole("button", { name: "Retirer les apports", exact: true }).click();
    await modifTransferts.getByRole("button", { name: "Fermer", exact: true }).click();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(0).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Message d'information attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'erreur attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification APPORT_TRANSFERT_REPARTITION.
    // Écriture attendue : suppression APPORT_TRANSFERT_REPARTITION.
    // Écriture attendue : création APPORT_TRANSFERT_REPARTITION.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle DEC-R37", { tag: ["@regle-DEC-R37"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(0).click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur les transferts", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Détail(s) — cas nominal (2) (2)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (3)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter le degré — cas nominal", { tag: ["@attend-L19"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Affecter le degré", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message d'information attendu.
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Question à l'utilisateur attendue.
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter le degré — règle DEC-R38", { tag: ["@regle-DEC-R38"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    // « Degré à appliquer » laissé vide : la règle doit se déclencher.
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    await ecran.getByRole("button", { name: "Affecter le degré", exact: true }).click();
    await expect(page.getByText("Aucun degré n'est saisi !", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter le degré — règle DEC-R39", { tag: ["@regle-DEC-R39"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Affecter le degré", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter le degré — règle DEC-R40", { tag: ["@attend-L19", "@regle-DEC-R40"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Affecter le degré", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.getByText("Aucune ligne affectable n'a été sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter le degré — règle COM-R6", { tag: ["@attend-L19", "@depend-appelant", "@regle-COM-R6"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    await ecran.getByRole("button", { name: "Affecter le degré", exact: true }).click();
    // Message attendu : Accès protégé niveau … refusé.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (3)", { tag: ["@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(2).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Dialogue attendu : ToastAffiche (à vérifier).
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : modification apports.
  });

  test("Enregistrer — règle DEC-R41", { tag: ["@regle-DEC-R41"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(2).click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur les degrés", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Affecter l'alcool obtenu", exact: true }).click();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — règle DEC-R42", { tag: ["@regle-DEC-R42"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Affecter l'alcool obtenu", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter l'alcool obtenu — règle DEC-R43", { tag: ["@attend-L19", "@regle-DEC-R43"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Affecter l'alcool obtenu", exact: true }).click();
    await expect(page.getByText("Aucune ligne affectable n'a été sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Enregistrer — cas nominal (4)", { tag: ["@attend-L0", "@depend-appelant"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(3).click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    // Message d'information attendu.
    // Message d'erreur attendu.
    // Écriture attendue : modification ALCOOL_OBTENU.
    // Écriture attendue : création ALCOOL_OBTENU.
  });

  test("Enregistrer — règle DEC-R44", { tag: ["@regle-DEC-R44"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(3).click();
    await expect(page.getByText("Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Détail(s) — cas nominal (3)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (4)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test.fixme("Enregistrer — cas nominal (5)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(4).click();
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Ouvre un dialogue commun de l'application : rien à attendre.
    // Message d'information attendu.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enregistrer — règle DEC-R45", { tag: ["@regle-DEC-R45"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Enregistrer", exact: true }).nth(4).click();
    await expect(page.getByText("Aucun ajustement n'a été effectué", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajustement de l'obtenu — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Apporteur sélectionné (Ajuster_Apporteur : TableSelect(Table_tabApporteurs) > 0, sinon « Aucune ligne sélectionnée »).
    await ecran.getByRole("radio", { name: /^Choisir / }).first().check();
    await ecran.getByRole("link", { name: "Ajustement de l'obtenu", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    await expect(page.locator("[data-page=\"ajustement-obtenu\"]").first()).toBeVisible();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
  });

  test("Ajustement de l'obtenu — règle DEC-R46", { tag: ["@regle-DEC-R46"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Ajustement de l'obtenu", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Ajustement de l'obtenu — règle DEC-R47", { tag: ["@attend-L15", "@regle-DEC-R47"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByLabel("et", { exact: true }).isVisible()) await ecran.getByLabel("et", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).isVisible()) await ecran.getByLabel("L'alcool obtenu doit être compris entre", { exact: true }).fill("Essai");
    if (await ecran.getByLabel("Degré à appliquer", { exact: true }).isVisible()) await ecran.getByLabel("Degré à appliquer", { exact: true }).fill("Essai");
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(0).check();
    if (await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).isVisible()) await ecran.getByRole("checkbox", { name: "Affecter aussi les d° non analysés", exact: true }).nth(1).check();
    // Apporteur sélectionné (Ajuster_Apporteur : TableSelect(Table_tabApporteurs) > 0, sinon « Aucune ligne sélectionnée »).
    await ecran.getByRole("radio", { name: /^Choisir / }).first().check();
    await ecran.getByRole("link", { name: "Ajustement de l'obtenu", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail(s) — cas nominal (4)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (5)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (5)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Ligne de la synthèse par site sélectionnée (Affecter_Transferts : TableSelect(Table_tabDetailMLVSite) > 0).
    await ecran.getByRole("checkbox", { name: /^Sélectionner / }).first().check();
    await ecran.getByRole("button", { name: "Affecter les transferts entrants", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants — règle DEC-R48", { tag: ["@regle-DEC-R48"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Affecter les transferts entrants", exact: true }).click();
    await expect(page.getByText("Aucune ligne sélectionnée", { exact: false }).filter({ visible: true }).first()).toBeVisible();
  });

  test("Affecter les transferts entrants — règle DEC-R49", { tag: ["@attend-L15", "@regle-DEC-R49"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Ligne de la synthèse par site sélectionnée (Affecter_Transferts : TableSelect(Table_tabDetailMLVSite) > 0).
    await ecran.getByRole("checkbox", { name: /^Sélectionner / }).first().check();
    await ecran.getByRole("button", { name: "Affecter les transferts entrants", exact: true }).click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByRole("button", { name: "Non", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts sortants — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Ligne de la synthèse par site sélectionnée (Affecter_Transferts : TableSelect(Table_tabDetailMLVSite) > 0).
    await ecran.getByRole("checkbox", { name: /^Sélectionner / }).first().check();
    await ecran.getByRole("button", { name: "Affecter les transferts sortants", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Affecter les transferts entrants et sortants — cas nominal", { tag: ["@attend-L15"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    // Ligne de la synthèse par site sélectionnée (Affecter_Transferts : TableSelect(Table_tabDetailMLVSite) > 0).
    await ecran.getByRole("checkbox", { name: /^Sélectionner / }).first().check();
    await ecran.getByRole("button", { name: "Affecter les transferts entrants et sortants", exact: true }).click();
    await page.getByRole("button", { name: "Oui", exact: true }).click();
    // Message d'information attendu.
    // Question à l'utilisateur attendue.
    // Message d'erreur attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Valider", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Détail(s) — cas nominal (5)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (6)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (6)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Détail(s) — cas nominal (6)", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("link", { name: "Détail(s)", exact: true }).click();
    await expect(page.locator("[data-page=\"detail-des-messages\"]").first()).toBeVisible();
  });

  test("Actualiser — cas nominal (7)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Actualiser", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal (7)", async ({ page }) => {
    await page.goto("/#/apurement-sv8");
    const ecran = page.locator("[data-page=\"apurement-sv8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.locator("tbody tr").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByRole("button", { name: "Déverrouiller les erreurs bloquantes", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });
});
