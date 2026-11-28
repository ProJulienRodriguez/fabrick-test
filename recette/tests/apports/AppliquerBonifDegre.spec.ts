import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_APPLIQUER_BONIF_DEGRE (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L15 — Apports] FEN_APPLIQUER_BONIF_DEGRE (« FEN_APPLIQUER_BONIF_DEGRE »)", () => {
  test("Valider — cas nominal", { tag: ["@attend-L0", "@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_DegreMaxi").isVisible()) await ecran.getByTestId("SAI_DegreMaxi").fill("Essai");
    if (await ecran.getByTestId("SAI_DegreMini").isVisible()) await ecran.getByTestId("SAI_DegreMini").fill("Essai");
    const ecriture = page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/api/') && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(r.request().method()),
      { timeout: 10000 },
    );
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    { const reponse = await ecriture; expect(reponse.ok(), `écriture dans l'API (statut ${reponse.status()})`).toBe(true); }
    // Ouvre Composant_Jauge.FEN_jauge à l'origine : remplacé par les dialogues communs, rien à attendre.
    // Ouvre FEN_jauge_Libre à l'origine : remplacé par les dialogues communs, rien à attendre.
    await expect(page.locator('.message', { hasText: "Enregistré." }).first()).toBeVisible();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : info (à vérifier).
    // Dialogue attendu : ouinon (à vérifier).
    // Dialogue attendu : OuiNon (à vérifier).
    // Dialogue attendu : Erreur (à vérifier).
    // Dialogue attendu : erreur (à vérifier).
    // Écriture attendue : modification APPORTS.
    // Écriture attendue : création HISTO_BONIFICATION.
    // Écriture attendue : modification HISTO_BONIFICATION.
  });

  test("Valider — règle clBonificationsApports/ValiderBonif/R1 : tabApporteursBonif..Occurrence <= 0", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await expect(page.getByText("Aucune bonification à appliquer", { exact: false }).first()).toBeVisible();
  });

  test("Valider — règle clBonificationsApports/ValiderBonif/R2 : ouinon(\"Appliquer les bonifications à \" + tabApporteursBonif..Occurrence + \" apporteurs, sur \" + nNbApports + \" apports?\") <> oui", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Valider — règle clBonificationsApports/ValiderBonif/R3 : HErreurBlocage() = Vrai ET OuiNon(\"Le verrouillage des apports a échoué\", \"Un autre poste doit être en train de travailler sur les apports\", \"Voulez vous réessayer?\") <> Oui", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  test("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  test("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R1 : PAS bControleMin", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Il faut saisir un degré minimum", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R2 : PAS bControleMax", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Il faut saisir un degré maximum", { exact: false }).first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R3 : PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMin _ET_ Table_tabApporteurs[nLigne].rALCPMin > Table_tabApporteurs[nLigne].rALCPBonif", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_DegreMaxi").isVisible()) await ecran.getByTestId("SAI_DegreMaxi").fill("Essai");
    if (await ecran.getByTestId("SAI_DegreMini").isVisible()) await ecran.getByTestId("SAI_DegreMini").fill("Essai");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié inférieur au seuil de contrôle.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R4 : PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET bControleMax _ET_ Table_tabApporteurs[nLigne].rALCPMax < Table_tabApporteurs[nLigne].rALCPBonif", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_DegreMaxi").isVisible()) await ecran.getByTestId("SAI_DegreMaxi").fill("Essai");
    if (await ecran.getByTestId("SAI_DegreMini").isVisible()) await ecran.getByTestId("SAI_DegreMini").fill("Essai");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE] Alc. P. Bonifié supérieur au seuil de contrôle.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R5 : PAS (Table_tabApporteurs[nLigne].nNbNonAnalyses = 0) ET Table_tabApporteurs[nLigne].rALCPBonif <> Table_tabApporteurs[nLigne].rALCPTotal ET monObjetBonif:ApporteurADesRepartitions(Table_tabApporteurs[nLigne].m_IDAPPORTEURS)", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    if (await ecran.getByTestId("SAI_DegreMaxi").isVisible()) await ecran.getByTestId("SAI_DegreMaxi").fill("Essai");
    if (await ecran.getByTestId("SAI_DegreMini").isVisible()) await ecran.getByTestId("SAI_DegreMini").fill("Essai");
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    // Message calculé à l'origine : [Table_tabApporteurs[nLigne].m_CODE_APPORTEUR] - [Table_tabApporteurs[nLigne].m_RAISON_SOCIALE]: il y a des apports répartis, vous devrez procéder à une répartition.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  test("Actualiser — règle FEN_APPLIQUER_BONIF_DEGRE/Actualiser_Feux/R6 : PAS bUneBonifSaisie", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(page.getByText("Aucune bonification saisie", { exact: false }).first()).toBeVisible();
  });

  test("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/appliquer-bonif-degre");
    const ecran = page.locator("[data-ecran=\"FEN_APPLIQUER_BONIF_DEGRE\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("m_IDAPPORTEURS").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
