import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FI_Selection (« FI_Selection »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Selection2() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function btnSELFichier() {
    // À reprendre : appel Gerer_Sortie_Champ
    setMessage("« BTN_SELFichier » : à réaliser.");
  }

  async function selectionSurExploitations() {
    // À reprendre : appel Ouvre_Liste_Modale_composant
    // À reprendre : appel Gerer_Sortie_Champ
    setMessage("« Sélection sur exploitations » : à réaliser.");
  }

  async function bouton() {
    // À reprendre : appel Gerer_Sortie_Champ
    setMessage("« Bouton » : à réaliser.");
  }

  async function btnSELDestination() {
    setMessage("« BTN_SELDestination » : à réaliser.");
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function valider() {
    // Règle d'origine : [FI_Selection/Valider/R1] si PAS bOk → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R2] si mon_clselection:sProcedureCtrlValidPerso <> "" ET PAS ExécuteTraitement(Mon_clSelection:sProcedureCtrlValidPerso, trtProcédure, Mon_clSelection) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R3] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET Mon_clSelection:nNbSelectionne = 0 → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R4] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET PAS (Mon_clSelection:nNbSelectionne = 0) ET PAS (Mon_clSelection:nNbSelectionne = 1) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Controle_PDFMail/R1] si Mon_clSelection:configPDFMAIL:bActif ET SC_Email.INT_ImprPdfIndividuel ET SC_Email.SEL_choixDestPDFMail = 2 ET Mon_clSelection:configPDFMAIL:sCheminRepDestination = "" → `Controle_PDFMail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Info
    // À reprendre : appel Valider
    fermer();
  }

  async function annuler2() {
    // À reprendre : appel ferme
    fermer();
  }

  async function valider2() {
    // Règle d'origine : [FI_Selection/Valider/R1] si PAS bOk → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R2] si mon_clselection:sProcedureCtrlValidPerso <> "" ET PAS ExécuteTraitement(Mon_clSelection:sProcedureCtrlValidPerso, trtProcédure, Mon_clSelection) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R3] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET Mon_clSelection:nNbSelectionne = 0 → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Valider/R4] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET PAS (Mon_clSelection:nNbSelectionne = 0) ET PAS (Mon_clSelection:nNbSelectionne = 1) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [FI_Selection/Controle_PDFMail/R1] si Mon_clSelection:configPDFMAIL:bActif ET SC_Email.INT_ImprPdfIndividuel ET SC_Email.SEL_choixDestPDFMail = 2 ET Mon_clSelection:configPDFMAIL:sCheminRepDestination = "" → `Controle_PDFMail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Info
    // À reprendre : appel Valider
    fermer();
  }

  async function btnSELdestPDF() {
    setMessage("« BTN_SELdestPDF » : à réaliser.");
  }

  async function btnSELdestPDF2() {
    setMessage("« BTN_SELdestPDF » : à réaliser.");
  }

  async function btnSELdestPDF3() {
    setMessage("« BTN_SELdestPDF » : à réaliser.");
  }

  async function lObjetEtLeCorpsDeLEMail() {
    // À reprendre : dialogue Info
    setMessage("« l'objet et le corps de l'E-Mail » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FI_Selection"}>
      <h1>{"FI_Selection"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="check">
          <input type="checkbox" data-testid={"INT_SaisieChk"} checked={values["INT_SaisieChk"] === 'true'} onChange={(event) => change("INT_SaisieChk", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_SaisieRadio"} checked={values["INT_SaisieRadio"] === 'true'} onChange={(event) => change("INT_SaisieRadio", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"SAI_saisie"}</span>
          <input data-testid={"SAI_saisie"} value={values["SAI_saisie"] ?? ''} onChange={(event) => change("SAI_saisie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_SaisieDate"}</span>
          <input data-testid={"SAI_SaisieDate"} value={values["SAI_SaisieDate"] ?? ''} onChange={(event) => change("SAI_SaisieDate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_SaisieNum"}</span>
          <input data-testid={"SAI_SaisieNum"} value={values["SAI_SaisieNum"] ?? ''} onChange={(event) => change("SAI_SaisieNum", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_saisieMonoLigne"}</span>
          <input data-testid={"SAI_saisieMonoLigne"} value={values["SAI_saisieMonoLigne"] ?? ''} onChange={(event) => change("SAI_saisieMonoLigne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HH:MM"}</span>
          <input data-testid={"SAI_SaisieHeure"} value={values["SAI_SaisieHeure"] ?? ''} onChange={(event) => change("SAI_SaisieHeure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input data-testid={"SAI_Fichier"} value={values["SAI_Fichier"] ?? ''} onChange={(event) => change("SAI_Fichier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mot de passe"}</span>
          <input data-testid={"SAI_MotDePasse"} value={values["SAI_MotDePasse"] ?? ''} onChange={(event) => change("SAI_MotDePasse", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_choix"} checked={values["INT_choix"] === 'true'} onChange={(event) => change("INT_choix", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_choixExcl"} checked={values["INT_choixExcl"] === 'true'} onChange={(event) => change("INT_choixExcl", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Choix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_choix"} value={values["SEL_choix"] ?? ''} onChange={(event) => change("SEL_choix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Combo_ZRBoutonRadio"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_ZRBoutonRadio"} value={values["Combo_ZRBoutonRadio"] ?? ''} onChange={(event) => change("Combo_ZRBoutonRadio", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_TousSelection"} value={values["Sel_TousSelection"] ?? ''} onChange={(event) => change("Sel_TousSelection", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_coche"} checked={values["INT_coche"] === 'true'} onChange={(event) => change("INT_coche", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_groupe"} checked={values["INT_groupe"] === 'true'} onChange={(event) => change("INT_groupe", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"COMBO_ZR"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_ZR"} value={values["COMBO_ZR"] ?? ''} onChange={(event) => change("COMBO_ZR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_Date1"}</span>
          <input data-testid={"SAI_Date1"} value={values["SAI_Date1"] ?? ''} onChange={(event) => change("SAI_Date1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_Date2"}</span>
          <input data-testid={"SAI_Date2"} value={values["SAI_Date2"] ?? ''} onChange={(event) => change("SAI_Date2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_temp"} value={values["Combo_temp"] ?? ''} onChange={(event) => change("Combo_temp", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date d'édition :"}</span>
          <input data-testid={"SAI_DateEdition"} value={values["SAI_DateEdition"] ?? ''} onChange={(event) => change("SAI_DateEdition", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Destination :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_Destination"} value={values["Combo_Destination"] ?? ''} onChange={(event) => change("Combo_Destination", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input data-testid={"SAI_destination"} value={values["SAI_destination"] ?? ''} onChange={(event) => change("SAI_destination", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_imprimante"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_imprimante"} value={values["Combo_imprimante"] ?? ''} onChange={(event) => change("Combo_imprimante", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nb. :"}</span>
          <input data-testid={"SAI_nbPage"} value={values["SAI_nbPage"] ?? ''} onChange={(event) => change("SAI_nbPage", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_imprimeSelection"} checked={values["INT_imprimeSelection"] === 'true'} onChange={(event) => change("INT_imprimeSelection", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_UniquementPortail"} checked={values["INT_UniquementPortail"] === 'true'} onChange={(event) => change("INT_UniquementPortail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Portail"} checked={values["INT_Portail"] === 'true'} onChange={(event) => change("INT_Portail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Titre"}</span>
          <input data-testid={"SAI_titreDocument"} value={values["SAI_titreDocument"] ?? ''} onChange={(event) => change("SAI_titreDocument", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date du document"}</span>
          <input data-testid={"SAI_DateDocument"} value={values["SAI_DateDocument"] ?? ''} onChange={(event) => change("SAI_DateDocument", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sel_Adh_ImpressionChoix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Adh_ImpressionChoix"} value={values["Sel_Adh_ImpressionChoix"] ?? ''} onChange={(event) => change("Sel_Adh_ImpressionChoix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélection dossier :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_Arborescence"} value={values["Combo_Arborescence"] ?? ''} onChange={(event) => change("Combo_Arborescence", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_PdfIndividuel"} checked={values["INT_PdfIndividuel"] === 'true'} onChange={(event) => change("INT_PdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input data-testid={"SAI_RepDestPDF"} value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Titre :"}</span>
          <input data-testid={"SAI_titreDocument"} value={values["SAI_titreDocument"] ?? ''} onChange={(event) => change("SAI_titreDocument", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_EnvoieParMail"} checked={values["INT_EnvoieParMail"] === 'true'} onChange={(event) => change("INT_EnvoieParMail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_PdfIndividuel"} checked={values["INT_PdfIndividuel"] === 'true'} onChange={(event) => change("INT_PdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input data-testid={"SAI_RepDestPDF"} value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Destination des fichiers créés"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_choixDestPDFMail"} value={values["SEL_choixDestPDFMail"] ?? ''} onChange={(event) => change("SEL_choixDestPDFMail", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input data-testid={"SAI_RepDestPDF"} value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_ImprPdfIndividuel"} checked={values["INT_ImprPdfIndividuel"] === 'true'} onChange={(event) => change("INT_ImprPdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_ImpcomplementClassique"} checked={values["INT_ImpcomplementClassique"] === 'true'} onChange={(event) => change("INT_ImpcomplementClassique", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_SELFichier"} onClick={() => void btnSELFichier()}>
          {"BTN_SELFichier"}
        </button>
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurExploitations()}>
          {"Sélection sur exploitations"}
        </button>
        <button type="button" data-testid={"BTN_bouton"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"BTN_SELDestination"} onClick={() => void btnSELDestination()}>
          {"BTN_SELDestination"}
        </button>
        <button type="button" data-testid={"Btn_Fermer"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"Btn_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer1"} onClick={() => void annuler2()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"Btn_Valider1"} onClick={() => void valider2()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_SELdestPDF"} onClick={() => void btnSELdestPDF()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" data-testid={"BTN_SELdestPDF"} onClick={() => void btnSELdestPDF2()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" data-testid={"BTN_SELdestPDF"} onClick={() => void btnSELdestPDF3()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" data-testid={"BTN_boutonObjetCorpsEmail"} onClick={() => void lObjetEtLeCorpsDeLEMail()}>
          {"l'objet et le corps de l'E-Mail"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
