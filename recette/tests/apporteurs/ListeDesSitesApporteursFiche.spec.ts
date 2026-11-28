import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_SITES_DISTILLERIES (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L5 — Apporteurs] Fiche_SITES_DISTILLERIES (« Fiche site apporteur »)", () => {
  test("Ajouter — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Ajouter — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Modifier_SOUS_ENTREPOSITAIRES").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").last();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("CODE_SITE").isVisible()) await ecran.getByTestId("CODE_SITE").fill("Essai");
    if (await ecran.getByTestId("CODE_APPORT").isVisible()) await ecran.getByTestId("CODE_APPORT").fill("Essai");
    if (await ecran.getByTestId("NOM_SITE").isVisible()) await ecran.getByTestId("NOM_SITE").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1").isVisible()) await ecran.getByTestId("ADRESSE1").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2").isVisible()) await ecran.getByTestId("ADRESSE2").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE1").isVisible()) await ecran.getByTestId("TELEPHONE1").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2").isVisible()) await ecran.getByTestId("TELEPHONE2").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAIL").isVisible()) await ecran.getByTestId("ADRESSEEMAIL").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("GENERATION_RELOGEMENT_ENTREE").isVisible()) await ecran.getByTestId("GENERATION_RELOGEMENT_ENTREE").check();
    if (await ecran.getByTestId("SAV").isVisible()) await ecran.getByTestId("SAV").fill("Essai");
    if (await ecran.getByTestId("GRPSAV").isVisible()) await ecran.getByTestId("GRPSAV").fill("Essai");
    if (await ecran.getByTestId("INSE").isVisible()) await ecran.getByTestId("INSE").fill("Essai");
    if (await ecran.getByTestId("APE").isVisible()) await ecran.getByTestId("APE").fill("Essai");
    if (await ecran.getByTestId("PPMCVI").isVisible()) await ecran.getByTestId("PPMCVI").fill("Essai");
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    // IDVITI_RECETTES_DOUANES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDBANQUES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Écriture attendue : suppression SOUS_ENTREPOSITAIRES.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fiche_SITES_DISTILLERIES/Supprimer_Selection/R1 : OuiNon(\"Supprimer ce sous entrepositaire ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("IMG_Logo — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("IMG_Logo").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Ajouter — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("BtnAjouterImage").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnEnleverImage").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Consulter — cas nominal", { tag: ["@attend-L6"] }, async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_SOUS_ENTREPOSITAIRES\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/liste-des-sites-apporteurs");
    await page.locator("[data-ecran=\"Table_SITES_DISTILLERIES\"]").getByTestId("Nouveau").click();
    const ecran = page.locator("[data-ecran=\"Fiche_SITES_DISTILLERIES\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("IDSOUS_ENTREPOSITAIRES").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
