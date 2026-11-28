import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine Fiche_APPORTEURS (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L5 — Apporteurs] Fiche_APPORTEURS (« Fiche Apporteur »)", () => {
  test("Copier les informations de l'apporteur dans l'exploitation — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MajExploitation").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    // Dialogue attendu : Dialogue (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Copier les informations de l'apporteur dans l'exploitation — règle Fiche_APPORTEURS/Btn_MajExploitation.Clic/R1 : Dialogue(\"Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ?\") = 2", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MajExploitation").click();
    await expect(page.getByText("Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ?", { exact: false }).first()).toBeVisible();
  });

  test("@ATGP — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("btn_AEF").click();
    await expect(page.locator("[data-ecran=\"FENANNU_Liste_Adress\"]")).toBeVisible();
  });

  test("Ajouter — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Ajouter_SOUS_ENTREPOSITAIRES").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"Table_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Enlever — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").last();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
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
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1 : OuiNon(\"Dissocier ce contact de l'apporteur ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1 : OuiNon(\"Supprimer ce mouvement de part sociale ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Enlever — règle BDD/Controle_Avant_Modifications/R1 : sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"RIGHT(NUM_ORDRE,1)='2'\", Vrai) > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("La sélection possède des mouvements de contrepartie Suppression impossible", { exact: false }).first()).toBeVisible();
  });

  test("Enlever — règle BDD/Controle_Avant_Modifications/R2 : sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"RIGHT(NUM_ORDRE,1)='2'\", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION(\"MOUVEMENT_VALIDE=1\", Vrai) > 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(page.getByText("La sélection possède des mouvements validés Suppression impossible", { exact: false }).first()).toBeVisible();
  });

  test("Enlever — règle Gestion_Niveau_Securite/Demande_Autorisation/R1 : Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> \"\" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    await page.getByTestId("BTN_Oui").click();
    // Message calculé à l'origine : Accès protégé niveau [nNiveauDemande] refusé..
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Enlever — règle Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1 : OuiNon(\"Supprimer cet IBAN ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_EnleverSOUS_ENTREPOSITAIRES").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Création d'un contact — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Creation_Contact").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Création d'un contact — règle Composant_Parametres/Parametre_Lit/R1 : Taille(sFamille) = 0 OU Taille(sFamille) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Creation_Contact").click();
    await expect(page.getByText("La famille doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Création d'un contact — règle Composant_Parametres/Parametre_Lit/R2 : Taille(sClef) = 0 OU Taille(sClef) > 50", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Creation_Contact").click();
    await expect(page.getByText("La clé doit être compris entre 0 et 50 caractéres", { exact: false }).first()).toBeVisible();
  });

  test("Création d'un contact — règle Composant_Parametres/Parametre_Lit/R3 : PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Btn_Creation_Contact").click();
    // Message calculé à l'origine : Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Modifier — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Modifier_PS1").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("P.J. — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("P_J").click();
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("P.J. — règle Fiche_APPORTEURS/P_J.Clic/R1 : HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, IDEMAILING_DETAIL) ET fFichierExiste(sFichierTemp) ET PAS fSupprime(sFichierTemp)", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("P_J").click();
    // Message calculé à l'origine : [ErreurInfo(errMessage)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("P.J. — règle Fiche_APPORTEURS/P_J.Clic/R2 : HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, IDEMAILING_DETAIL) ET HInfoMémo(EMAILING_DETAIL, PIECEJOINTE) <> \"\" ET PAS (HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, sFichierTemp))", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("P_J").click();
    // Message calculé à l'origine : [HErreurInfo(hErrComplet)].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Supprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").last();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Enlever_PS").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Modifier_PS").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Consulter — cas nominal", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte_PS").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]")).toBeVisible();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Ajouter — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Ajouter_PS").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"Table_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Ajouter — cas nominal (3)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Ajouter_IBAN").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    await expect(page.locator("[data-ecran=\"Table_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
    // Écriture attendue : création APPORTEURS_CONTACTS.
  });

  test("Consulter — cas nominal (2)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Consulte_IBAN").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_PARTS_HISTORIQUE_MVT\"]")).toBeVisible();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Modifier — cas nominal (3)", { tag: ["@attend-L11"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BTN_Modifier_IBAN").click();
    // Confirmation possible (`Dialogue` à l'origine) : « Oui » si elle s'affiche.
    const oui = page.getByTestId("BTN_Oui");
    await oui.waitFor({ state: 'visible', timeout: 3000 }).then(() => oui.click(), () => undefined);
    await expect(page.locator("[data-ecran=\"Fiche_CONTACTS\"]")).toBeVisible();
    // Dialogue attendu : Dialogue (à vérifier).
    // Dialogue attendu : info (à vérifier).
  });

  test("Supprimer — cas nominal (2)", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").last();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    if (await ecran.getByTestId("MANDAT").isVisible()) await ecran.getByTestId("MANDAT").check();
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("Btn_Enlever_IBAN").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : Info (à vérifier).
    // Écriture attendue : suppression APPORTEURS_CONTACTS.
    // Écriture attendue : suppression PARTS_HISTORIQUE_MVT.
    // Écriture attendue : suppression CCCAVET4.
    await expect(ecran.first()).toBeVisible();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle Fiche_APPORTEURS/Actualiser_Feux/R1 : NUM_MANDAT <> \"\" ET PAS HEnDehors(sdApporteur_Fiche_Actualiser_Feux)", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    // IDTYPE_APPORTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("EST_INACTIF").isVisible()) await ecran.getByTestId("EST_INACTIF").check();
    if (await ecran.getByTestId("ADHERENT").isVisible()) await ecran.getByTestId("ADHERENT").check();
    // IDSITES_DISTILLERIES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDDISTILLERIE_APPORTEUSE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDAPPORTEURS_GROUPEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("TELECOPIE").isVisible()) await ecran.getByTestId("TELECOPIE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILING").isVisible()) await ecran.getByTestId("ENVOI_EMAILING").check();
    if (await ecran.getByTestId("ADRESSESITE").isVisible()) await ecran.getByTestId("ADRESSESITE").fill("Essai");
    if (await ecran.getByTestId("DATENAISSANCE").isVisible()) await ecran.getByTestId("DATENAISSANCE").fill("2026-01-01");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("NOME").isVisible()) await ecran.getByTestId("NOME").fill("Essai");
    if (await ecran.getByTestId("ADRESSE1E").isVisible()) await ecran.getByTestId("ADRESSE1E").fill("Essai");
    if (await ecran.getByTestId("ADRESSE2E").isVisible()) await ecran.getByTestId("ADRESSE2E").fill("Essai");
    // COMBO_ZCODESPOSTAUX : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("SAI_CODEPOSTAL").isVisible()) await ecran.getByTestId("SAI_CODEPOSTAL").fill("Essai");
    if (await ecran.getByTestId("ADRESSEEMAILE").isVisible()) await ecran.getByTestId("ADRESSEEMAILE").fill("Essai");
    if (await ecran.getByTestId("ADRESSESITEE").isVisible()) await ecran.getByTestId("ADRESSESITEE").fill("Essai");
    if (await ecran.getByTestId("ENVOI_EMAILINGE").isVisible()) await ecran.getByTestId("ENVOI_EMAILINGE").check();
    if (await ecran.getByTestId("TELEPHONE1E").isVisible()) await ecran.getByTestId("TELEPHONE1E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONE2E").isVisible()) await ecran.getByTestId("TELEPHONE2E").fill("Essai");
    if (await ecran.getByTestId("TELEPHONEPORTABLEE").isVisible()) await ecran.getByTestId("TELEPHONEPORTABLEE").fill("Essai");
    if (await ecran.getByTestId("TELECOPIEE").isVisible()) await ecran.getByTestId("TELECOPIEE").fill("Essai");
    // ADRESSE_COMMUNICATION : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // CBO_Pays : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NOCVI_EVV").isVisible()) await ecran.getByTestId("NOCVI_EVV").fill("Essai");
    // IDVITI_COMMUNES : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ASSUJETTITVA").isVisible()) await ecran.getByTestId("ASSUJETTITVA").check();
    if (await ecran.getByTestId("NUM_TVA").isVisible()) await ecran.getByTestId("NUM_TVA").fill("Essai");
    if (await ecran.getByTestId("NUM_ACCISE").isVisible()) await ecran.getByTestId("NUM_ACCISE").fill("Essai");
    if (await ecran.getByTestId("NUM_BOUILLEUR").isVisible()) await ecran.getByTestId("NUM_BOUILLEUR").fill("Essai");
    if (await ecran.getByTestId("NUM_SIRET").isVisible()) await ecran.getByTestId("NUM_SIRET").fill("Essai");
    if (await ecran.getByTestId("RENTE").isVisible()) await ecran.getByTestId("RENTE").check();
    if (await ecran.getByTestId("DEMITARIF").isVisible()) await ecran.getByTestId("DEMITARIF").check();
    // IDSECTEUR : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDRACINE_COMPTABLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("NUM_CPT").isVisible()) await ecran.getByTestId("NUM_CPT").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_MARC").isVisible()) await ecran.getByTestId("APPORTEUR_MARC").check();
    // IDTRANSPORTEURS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDMODE_REGLEMENT : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("ENRICHISSEMENT").isVisible()) await ecran.getByTestId("ENRICHISSEMENT").check();
    // MANDAT laissé vide : la règle doit se déclencher.
    if (await ecran.getByTestId("DATE_MANDAT").isVisible()) await ecran.getByTestId("DATE_MANDAT").fill("2026-01-01");
    if (await ecran.getByTestId("NUM_MANDAT").isVisible()) await ecran.getByTestId("NUM_MANDAT").fill("Essai");
    // IDDEPOTS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // IDCOURTIERS : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("REGISTRE_COMMERCE").isVisible()) await ecran.getByTestId("REGISTRE_COMMERCE").fill("Essai");
    if (await ecran.getByTestId("APPORTEUR_PARTIEL").isVisible()) await ecran.getByTestId("APPORTEUR_PARTIEL").check();
    if (await ecran.getByTestId("APPORTEUR_LIES").isVisible()) await ecran.getByTestId("APPORTEUR_LIES").check();
    if (await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").isVisible()) await ecran.getByTestId("INT_APPORTEUR_HORSGROUPEMENT").check();
    if (await ecran.getByTestId("LIEU_SERVICE_IMPOTS").isVisible()) await ecran.getByTestId("LIEU_SERVICE_IMPOTS").fill("Essai");
    if (await ecran.getByTestId("IDElectroniqueDeFacturation").isVisible()) await ecran.getByTestId("IDElectroniqueDeFacturation").fill("Essai");
    // IDZONE_VITICOLE : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("DATE_ADHESION").isVisible()) await ecran.getByTestId("DATE_ADHESION").fill("2026-01-01");
    if (await ecran.getByTestId("DATE_FIN_ENGAGEMENT").isVisible()) await ecran.getByTestId("DATE_FIN_ENGAGEMENT").fill("2026-01-01");
    if (await ecran.getByTestId("Sai_SoldePS").isVisible()) await ecran.getByTestId("Sai_SoldePS").fill("1");
    if (await ecran.getByTestId("Sai_Solde_Valorise_PS").isVisible()) await ecran.getByTestId("Sai_Solde_Valorise_PS").fill("1");
    // Sel_Annule : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Campagne : liste à choisir (valeurs à reprendre de l'écran d'origine).
    // Sel_Type_Prefacture : liste à choisir (valeurs à reprendre de l'écran d'origine).
    if (await ecran.getByTestId("CODE_APPORTEUR").isVisible()) await ecran.getByTestId("CODE_APPORTEUR").fill("Essai");
    if (await ecran.getByTestId("RAISON_SOCIALE").isVisible()) await ecran.getByTestId("RAISON_SOCIALE").fill("Essai");
    if (await ecran.getByTestId("FicheMere_DateMaj").isVisible()) await ecran.getByTestId("FicheMere_DateMaj").fill("2026-01-01T12:00:00");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : Matricule : [NUM_MANDAT] déjà utilisé par l'apporteur [sdApporteur_Fiche_Actualiser_Feux.CODE_APPORTEUR] [sdApporteur_Fiche_Actualiser_Feux.RAISON_SOCIALE].
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Premier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Precedent").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Imprimer_Fiche").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Suivant").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Dernier").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByTestId("Creation_Suivante").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan2").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("OK").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    const ecran = page.locator("[data-ecran=\"Fiche_APPORTEURS\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("NOM").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Modifier").click();
    // Dialogue attendu : info (à vérifier).
    await expect(ecran.first()).toBeVisible();
  });
});
