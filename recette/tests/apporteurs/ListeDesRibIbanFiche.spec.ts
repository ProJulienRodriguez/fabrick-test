import { expect, test } from '@playwright/test';

/*
 * Scénarios de recette de la page « Fiche RIB/IBAN » de l'application : la page par son adresse,
 * ses boutons et ses champs par leur libellé, ses règles par leur identifiant (dossier de
 * traçabilité de la fabrique).
 */
test.describe("Apporteurs › Fiche RIB/IBAN", { tag: ["@page-liste-des-rib-iban-fiche"] }, () => {
  test("Premier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Premier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Precedent — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Précédent", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Imprimer — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Imprimer", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });

  test("Suivant — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Suivant", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Dernier — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Dernier", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Nouveau (Ins.) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Nouveau (Ins.)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Fermer — cas nominal", { tag: ["@attend-L20"] }, async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Fermer", exact: true }).nth(0).click();
    await expect(ecran.first()).toBeHidden();
  });

  test("OK (F5) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "OK (F5)", exact: true }).click();
    await expect(ecran.first()).toBeVisible();
  });

  test("Modifier (Ctrl+M) — cas nominal", async ({ page }) => {
    await page.goto("/#/fiche-apporteur");
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un contact existant", exact: true }).click();
    // Complété : à l'origine, « Ajouter » (Ajouter_Selection) agit selon l'onglet courant ; sur l'onglet Contacts il
    // ouvre le choix des contacts, et la fiche RIB/IBAN s'ouvre par « Ajouter » de l'onglet RIB/IBAN
    // (Ajouter un IBAN → Ajouter_Selection_P1_7 → Menu_CCCAVET4_MDI(2), docs/origine/fiche_apporteurs.md).
    await page.getByRole("dialog", { name: "Liste des contacts", exact: true }).getByRole("button", { name: "Fermer", exact: true }).click();
    await page.locator("[data-page=\"fiche-apporteur\"]").getByRole("link", { name: "Ajouter un IBAN", exact: true }).click();
    const ecran = page.locator("[data-page=\"liste-des-rib-iban-fiche\"]");
    await expect(ecran.first()).toBeVisible();
    await ecran.getByRole("button", { name: "Modifier (Ctrl+M)", exact: true }).click();
    // Message d'information attendu.
    await expect(ecran.first()).toBeVisible();
  });
});
