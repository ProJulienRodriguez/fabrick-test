import { expect, test } from '@playwright/test';

/*
 * Scénarios de caractérisation de l'écran d'origine FEN_AjustementObtenu_SV8 (scenarios.json), rejoués sur
 * l'application réécrite. Généré par wdparse : à compléter (valeurs métier, dialogues).
 */
test.describe("[L10 — Déclarations de récolte et SV8] FEN_AjustementObtenu_SV8 (« Ajustement obtenu »)", () => {
  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Valider — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    await page.getByTestId("BTN_Oui").click();
    await expect(ecran.first()).toBeHidden();
    // Dialogue attendu : ouinon (à vérifier).
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Valider — règle FEN_AjustementObtenu_SV8/RAD_VALIDE/R1 : ouinon(\"Valider l'ajustement saisi ?\") <> Oui", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("BtnOK").click();
    // La règle se déclenche quand on répond « Non » à la question.
    await page.getByTestId("BTN_Non").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Fermer — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Fermer_Plan1").click();
    await expect(ecran.first()).toBeHidden();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — cas nominal", { tag: ["@attend-L0"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.locator("[data-ecran=\"Fen_DetailFeux\"]")).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R1 : monApporteurApure = Null", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("Il faut sélectionner un apporteur qui apure", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R2 : monApporteurnonApure = Null", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("Il faut sélectionner un apporteur qui n'apure pas", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R3 : monApporteurApure:m_IDAPPORTEURS = monApporteurNonApure:m_IDAPPORTEURS", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("L'apporteur receveur est le même que l'apporteur donneur", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R4 : mAtransferer > mAffectable", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    // Message calculé à l'origine : [sLibLigne] : Valeur à transférer supérieure à l'affectable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R5 : mAtransferer > mDispo", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    // Message calculé à l'origine : [sLibLigne] : Valeur à transférer supérieure à l'attribuable.
    await expect(page.locator('.message').first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R6 : :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rALCP_total", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("L'alcool obtenu serait supérieur à l'alcool puissance !", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R7 : :monApporteurApure:rALCObtenu_total - :rTransfereTotal < :monApporteurApure:rSV8", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("L'apporteur qui apure n'apurerait plus !", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R8 : :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("L'apporteur pourra apurer !", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R9 : PAS (:monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8)", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("L'apporteur n'apurera pas !", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Btn_Detail — règle clAjustementObtenuApporteur/Controler/R10 : PAS bSaisie", { tag: ["@procedure-partagee"] }, async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_Detail").click();
    await expect(page.getByText("Aucune valeur n'a été saisie!", { exact: false }).first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Actualiser — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_MAJ_Regles_Metiers").click();
    await expect(ecran.first()).toBeVisible();
  });

  // FEN_AjustementObtenu_SV8 reçoit monApurementRecu (clApurementSV8 dynamique) de l'écran qui l'ouvre : une ouverture directe ne le reconstitue
  // pas. L'atteindre par Fen_Principale › Apurement SV8, puis Fen_ApurementSV8 › Table tabApporteurs, puis retirer `fixme`.
  test.fixme("Déverrouiller les erreurs bloquantes — cas nominal", async ({ page }) => {
    await page.goto("/#/ajustement-obtenu");
    const ecran = page.locator("[data-ecran=\"FEN_AjustementObtenu_SV8\"]");
    await expect(ecran.first()).toBeVisible();
    const ligne = ecran.getByTestId("nIdsite").first();
    if (await ligne.isVisible()) await ligne.click();
    await ecran.getByTestId("Btn_deverouiller").click();
    await expect(ecran.first()).toBeVisible();
  });
});
