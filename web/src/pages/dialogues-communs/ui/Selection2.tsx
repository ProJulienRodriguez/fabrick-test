import { useRef, useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Selection 2 (« Selection 2 »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Selection2({ boutonsVisibles = false, nomFenRedacEmail = '' }: Readonly<{
  /** `Fonctions_internes.sNomFenRedacEmail` : fenêtre de rédaction des e-mails (vide = non paramétrée). */
  nomFenRedacEmail?: string;
  /**
   * `bBoutonsVisibles` de Selection 2 (faux par défaut). Choix du référent (carnet des décisions,
   * à confirmer par un expert WinDev dans le .wdw) : une seule paire Annuler / Valider est visible à
   * la fois — Annuler / Valider si vrai, sinon Btn_Fermer1 / Btn_Valider1 (plan 2).
   */
  boutonsVisibles?: boolean;
}> = {}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const selecteurFichier = useRef<HTMLInputElement>(null);
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  // BTN_SELFichier — Clic : fSélecteur / fRepSélecteur du poste → sélecteur de fichier du navigateur ;
  // le nom choisi remplit SAI_Fichier (ATT_valFichier), sinon la valeur est gardée.
  async function btnSELFichier() {
    selecteurFichier.current?.click();
    // À reprendre : appel Gerer_Sortie_Champ("S", nLigne, sFichier, 2) — procédure de Selection 2 liée
    // à la zone répétée ZR_Saisie construite par l'appelant (clSelection), absente de la page seule.
  }

  function fichierChoisi(fichiers: FileList | null) {
    const sFichier = fichiers?.[0]?.name ?? '';
    if (sFichier !== '') change("SAI_Fichier", sFichier);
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

  // Annuler et Btn_Fermer1 : même code au clic (ferme(MaFenêtre)).
  async function annuler() {
    fermer();
  }

  // Valider et Btn_Valider1 : même code au clic (Valider(bConstruitListeGlobal, bCompteNombreGlobal, vrai)).
  async function valider() {
    // Règle d'origine : [DIA-R4] si PAS bOk → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [DIA-R5] si mon_clselection:sProcedureCtrlValidPerso <> "" ET PAS ExécuteTraitement(Mon_clSelection:sProcedureCtrlValidPerso, trtProcédure, Mon_clSelection) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [DIA-R6] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET Mon_clSelection:nNbSelectionne = 0 → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [DIA-R7] si (bCompteNombre OU Mon_clSelection:bSelectionnerUnSeul) ET Mon_clSelection:bSelectionnerUnSeul ET PAS (Mon_clSelection:nNbSelectionne = 0) ET PAS (Mon_clSelection:nNbSelectionne = 1) → `Valider` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [DIA-R8] si Mon_clSelection:configPDFMAIL:bActif ET SC_Email.INT_ImprPdfIndividuel ET SC_Email.SEL_choixDestPDFMail = 2 ET Mon_clSelection:configPDFMAIL:sCheminRepDestination = "" → `Controle_PDFMail` renvoie Faux (effet sur l'action à observer : l'appelant décide)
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

  // BTN_boutonObjetCorpsEmail — Clic : si Fonctions_internes.sNomFenRedacEmail = "" → Info(...).
  async function lObjetEtLeCorpsDeLEMail() {
    if (nomFenRedacEmail === '') {
      setMessage("Fenêtre de rédaction des E-Mail non paramétrée");
      return;
    }
    // À reprendre : ouvre(sNomFenRedacEmail, sTableEmail, sObjet, sCorps, sReference) — la fenêtre de
    // rédaction est paramétrée par l'appelant (Fonctions_internes), aucune n'est connue de ce lot.
    setMessage("« l'objet et le corps de l'E-Mail » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"selection-2"}>
      <h1>{"selection-2"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="check">
          <input type="checkbox" checked={values["INT_SaisieChk"] === 'true'} onChange={(event) => change("INT_SaisieChk", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_SaisieRadio"] === 'true'} onChange={(event) => change("INT_SaisieRadio", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"SAI_saisie"}</span>
          <input value={values["SAI_saisie"] ?? ''} onChange={(event) => change("SAI_saisie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_SaisieDate"}</span>
          <input value={values["SAI_SaisieDate"] ?? ''} onChange={(event) => change("SAI_SaisieDate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_SaisieNum"}</span>
          <input value={values["SAI_SaisieNum"] ?? ''} onChange={(event) => change("SAI_SaisieNum", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_saisieMonoLigne"}</span>
          <input value={values["SAI_saisieMonoLigne"] ?? ''} onChange={(event) => change("SAI_saisieMonoLigne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HH:MM"}</span>
          <input value={values["SAI_SaisieHeure"] ?? ''} onChange={(event) => change("SAI_SaisieHeure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input value={values["SAI_Fichier"] ?? ''} onChange={(event) => change("SAI_Fichier", event.target.value)} />
        </label>
        <input ref={selecteurFichier} type="file" hidden aria-hidden="true" tabIndex={-1}
          onChange={(event) => fichierChoisi(event.target.files)} />
        <label className="field">
          <span>{"Mot de passe"}</span>
          <input value={values["SAI_MotDePasse"] ?? ''} onChange={(event) => change("SAI_MotDePasse", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_choix"] === 'true'} onChange={(event) => change("INT_choix", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_choixExcl"] === 'true'} onChange={(event) => change("INT_choixExcl", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Choix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_choix"] ?? ''} onChange={(event) => change("SEL_choix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Combo_ZRBoutonRadio"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_ZRBoutonRadio"] ?? ''} onChange={(event) => change("Combo_ZRBoutonRadio", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel_TousSelection"] ?? ''} onChange={(event) => change("Sel_TousSelection", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_coche"] === 'true'} onChange={(event) => change("INT_coche", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_groupe"] === 'true'} onChange={(event) => change("INT_groupe", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"COMBO_ZR"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["COMBO_ZR"] ?? ''} onChange={(event) => change("COMBO_ZR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_Date1"}</span>
          <input value={values["SAI_Date1"] ?? ''} onChange={(event) => change("SAI_Date1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_Date2"}</span>
          <input value={values["SAI_Date2"] ?? ''} onChange={(event) => change("SAI_Date2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_temp"] ?? ''} onChange={(event) => change("Combo_temp", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date d'édition :"}</span>
          <input value={values["SAI_DateEdition"] ?? ''} onChange={(event) => change("SAI_DateEdition", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Destination :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_Destination"] ?? ''} onChange={(event) => change("Combo_Destination", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Fichier :"}</span>
          <input value={values["SAI_destination"] ?? ''} onChange={(event) => change("SAI_destination", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_imprimante"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_imprimante"] ?? ''} onChange={(event) => change("Combo_imprimante", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nb. :"}</span>
          <input value={values["SAI_nbPage"] ?? ''} onChange={(event) => change("SAI_nbPage", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_imprimeSelection"] === 'true'} onChange={(event) => change("INT_imprimeSelection", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_UniquementPortail"] === 'true'} onChange={(event) => change("INT_UniquementPortail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_Portail"] === 'true'} onChange={(event) => change("INT_Portail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Titre"}</span>
          <input value={values["SAI_titreDocument"] ?? ''} onChange={(event) => change("SAI_titreDocument", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date du document"}</span>
          <input value={values["SAI_DateDocument"] ?? ''} onChange={(event) => change("SAI_DateDocument", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sel_Adh_ImpressionChoix"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel_Adh_ImpressionChoix"] ?? ''} onChange={(event) => change("Sel_Adh_ImpressionChoix", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélection dossier :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_Arborescence"] ?? ''} onChange={(event) => change("Combo_Arborescence", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_PdfIndividuel"] === 'true'} onChange={(event) => change("INT_PdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Titre :"}</span>
          <input value={values["SAI_titreDocument"] ?? ''} onChange={(event) => change("SAI_titreDocument", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_EnvoieParMail"] === 'true'} onChange={(event) => change("INT_EnvoieParMail", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_PdfIndividuel"] === 'true'} onChange={(event) => change("INT_PdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Destination des fichiers créés"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_choixDestPDFMail"] ?? ''} onChange={(event) => change("SEL_choixDestPDFMail", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Répertoire de destination :"}</span>
          <input value={values["SAI_RepDestPDF"] ?? ''} onChange={(event) => change("SAI_RepDestPDF", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_ImprPdfIndividuel"] === 'true'} onChange={(event) => change("INT_ImprPdfIndividuel", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_ImpcomplementClassique"] === 'true'} onChange={(event) => change("INT_ImpcomplementClassique", String(event.target.checked))} />
          {"Sélecteur"}
        </label>
      </form>
      <div className="actions">
        <button type="button" onClick={() => void btnSELFichier()}>
          {"BTN_SELFichier"}
        </button>
        <button type="button" onClick={() => void selectionSurExploitations()}>
          {"Sélection sur exploitations"}
        </button>
        <button type="button" onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" onClick={() => void btnSELDestination()}>
          {"BTN_SELDestination"}
        </button>
        {/* Initialiser : Btn_Fermer..Visible = bBoutonsVisibles ; Btn_Valider..Visible = bBoutonsVisibles.
            Une seule paire visible à la fois (choix du référent, DECISIONS.md, à confirmer dans le .wdw). */}
        {boutonsVisibles ? (
          <>
            <button type="button" onClick={() => void annuler()}>
              {"Annuler"}
            </button>
            <button type="button" onClick={() => void valider()}>
              {"Valider"}
            </button>
          </>
        ) : (
          <>
            <button type="button" onClick={() => void annuler()}>
              {"Annuler"}
            </button>
            <button type="button" onClick={() => void valider()}>
              {"Valider"}
            </button>
          </>
        )}
        <button type="button" onClick={() => void btnSELdestPDF()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" onClick={() => void btnSELdestPDF2()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" onClick={() => void btnSELdestPDF3()}>
          {"BTN_SELdestPDF"}
        </button>
        <button type="button" onClick={() => void lObjetEtLeCorpsDeLEMail()}>
          {"l'objet et le corps de l'E-Mail"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
