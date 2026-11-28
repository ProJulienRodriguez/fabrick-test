import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine Fen_MAJ (« Mise à jour rapide »), lot L17 — Maintenance des données.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function MiseAJourRapide() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function selectionSur1() {
    // À reprendre : appel Fonctions_Internes.Renvoi_Selection_Enumeree
    // À reprendre : appel Composant_Table.Ouvre_Liste_Modale
    // À reprendre : appel CompteSelection
    setMessage("« Sélection sur %1 » : à réaliser.");
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function valider() {
    // Règle d'origine : [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification sTableDestination (table absente du modèle)
    // À reprendre : modification sTable_Source (table absente du modèle)
    // À reprendre : création SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Validation
    fermer();
  }

  async function valider2() {
    // Règle d'origine : [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification sTableDestination (table absente du modèle)
    // À reprendre : modification sTable_Source (table absente du modèle)
    // À reprendre : création SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : modification SYS_CHAMPS_COMPLEMENTS_VALEURS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Validation
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Fen_MAJ"}>
      <h1>{"Mise à jour rapide"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Veuillez saisir votre valeur."}</span>
          <input data-testid={"Sai_ValTexte"} value={values["Sai_ValTexte"] ?? ''} onChange={(event) => change("Sai_ValTexte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Cmb_Val"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Val"} value={values["Cmb_Val"] ?? ''} onChange={(event) => change("Cmb_Val", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Cmb_Champ_Complementaire"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Champ_Complementaire"} value={values["Cmb_Champ_Complementaire"] ?? ''} onChange={(event) => change("Cmb_Champ_Complementaire", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Sel"} checked={values["Int_Sel"] === 'true'} onChange={(event) => change("Int_Sel", String(event.target.checked))} />
          {"Int_Sel"}
        </label>
        <label className="field">
          <span>{"JJ/MM/AAAA"}</span>
          <input data-testid={"Sai_ValDate"} value={values["Sai_ValDate"] ?? ''} onChange={(event) => change("Sai_ValDate", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sai_ValNum"}</span>
          <input data-testid={"Sai_ValNum"} value={values["Sai_ValNum"] ?? ''} onChange={(event) => change("Sai_ValNum", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Val"} checked={values["Int_Val"] === 'true'} onChange={(event) => change("Int_Val", String(event.target.checked))} />
          {"Int_Val"}
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"Sai_ValHeure"} value={values["Sai_ValHeure"] ?? ''} onChange={(event) => change("Sai_ValHeure", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type"} value={values["Sel_Type"] ?? ''} onChange={(event) => change("Sel_Type", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSur1()}>
          {"Sélection sur %1"}
        </button>
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Valider1"} onClick={() => void valider2()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"BTN_Annuler1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
