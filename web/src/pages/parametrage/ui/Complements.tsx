import { useState } from 'react';
import { fermer, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine Fen_Complements (« Compléments »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Complements() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function image() {
    // Règle d'origine : [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Composant_Champs_Complementaires.Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : appel Gestion_Complement:Selectionne_Valeur_Configuration
    // À reprendre : appel val
    // À reprendre : appel Gestion_Complement:Verrouille_Ligne
    // À reprendre : appel Gestion_Complement:Reinitialise_Valeur_Par_Defaut
    // À reprendre : appel Gestion_Complement:Enregistre_Ligne_Table_Configurations
    ouvrir("choix-param");
  }

  async function souligne() {
    setMessage("« Souligné » : à réaliser.");
  }

  async function italique() {
    setMessage("« Italique » : à réaliser.");
  }

  async function gras() {
    setMessage("« Gras » : à réaliser.");
  }

  async function coller() {
    setMessage("« Coller » : à réaliser.");
  }

  async function copier() {
    setMessage("« Copier » : à réaliser.");
  }

  async function couper() {
    setMessage("« Couper » : à réaliser.");
  }

  async function centrer() {
    setMessage("« Centrer » : à réaliser.");
  }

  async function alignementADroite() {
    setMessage("« Alignement à droite » : à réaliser.");
  }

  async function alignementAGauche() {
    setMessage("« Alignement à gauche » : à réaliser.");
  }

  async function justifier() {
    setMessage("« Justifier » : à réaliser.");
  }

  async function verifierLOrthographe() {
    // Règle d'origine : [Fen_Complements/bCorrigerTexte/R1] si PAS (1 <= pnTypeVérification <= 3) → le message « [message traduit non lisible dans les sources][pnTypeVérification] » est affiché
    // Règle d'origine : [Fen_Complements/bCorrigerTexte/R2] si sTemp ~= "" → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [Fen_Complements/bCorrigerTexte/R3] si PressePapier() ~= "" → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [Fen_Complements/bCorrigerTexte/R4] si pnTypeVérification = 3 ET Position(SansEspace(PressePapier()), " ") > 0 → le message « message traduit non lisible dans les sources » est affiché
    // Règle d'origine : [Fen_Complements/bCorrigerTexte/R5] si ObjetActif("Word.Application") = Null ET Word = Null → le message « message traduit non lisible dans les sources » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : appel bCorrigerTexte
    setMessage("« Vérifier l'orthographe » : à réaliser.");
  }

  async function ok() {
    // Règle d'origine : [WCP2_CWD_Complements_Configuration/Valide_Enregistrement_Complements/R1] si TableauInfo(:tComplement_Configuration_Modifies, tiNombreLignes) = 1 ET bConfirmationObtenue ET :tComplement_Configuration_Modifies[1][2] = "" → le message « Nom du champ complémentaire obligatoire » est affiché
    // Règle d'origine : [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification SYS_CHAMPS_COMPLEMENTS_DEFINITION (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel Gestion_Complement:Valide_Enregistrement_Complements
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Fen_Complements"}>
      <h1>{"Compléments"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IdComplements"}</span>
          <input data-testid={"IdComplements"} value={values["IdComplements"] ?? ''} onChange={(event) => change("IdComplements", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Valeur"}</span>
          <input data-testid={"Paramètre"} value={values["Paramètre"] ?? ''} onChange={(event) => change("Paramètre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Image"}</span>
          <input data-testid={"Valeur"} value={values["Valeur"] ?? ''} onChange={(event) => change("Valeur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Num_Ligne"}</span>
          <input data-testid={"Num_Ligne"} value={values["Num_Ligne"] ?? ''} onChange={(event) => change("Num_Ligne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Couleur de la police"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Couleur"} value={values["Couleur"] ?? ''} onChange={(event) => change("Couleur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Taille de la police"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"TaillePolice"} value={values["TaillePolice"] ?? ''} onChange={(event) => change("TaillePolice", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SaisieTexte"}</span>
          <input data-testid={"SaisieTexte"} value={values["SaisieTexte"] ?? ''} onChange={(event) => change("SaisieTexte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COl_POLICE"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Police"} value={values["Police"] ?? ''} onChange={(event) => change("Police", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"Image"} onClick={() => void image()}>
          {"Image"}
        </button>
        <button type="button" data-testid={"StyleSouligné"} onClick={() => void souligne()}>
          {"Souligné"}
        </button>
        <button type="button" data-testid={"StyleItalique"} onClick={() => void italique()}>
          {"Italique"}
        </button>
        <button type="button" data-testid={"StyleGras"} onClick={() => void gras()}>
          {"Gras"}
        </button>
        <button type="button" data-testid={"BtnColler"} onClick={() => void coller()}>
          {"Coller"}
        </button>
        <button type="button" data-testid={"BtnCopier"} onClick={() => void copier()}>
          {"Copier"}
        </button>
        <button type="button" data-testid={"BtnCouper"} onClick={() => void couper()}>
          {"Couper"}
        </button>
        <button type="button" data-testid={"BtnCentrer"} onClick={() => void centrer()}>
          {"Centrer"}
        </button>
        <button type="button" data-testid={"BtnDroite"} onClick={() => void alignementADroite()}>
          {"Alignement à droite"}
        </button>
        <button type="button" data-testid={"BtnGauche"} onClick={() => void alignementAGauche()}>
          {"Alignement à gauche"}
        </button>
        <button type="button" data-testid={"BtnJustifier"} onClick={() => void justifier()}>
          {"Justifier"}
        </button>
        <button type="button" data-testid={"BtnCorrigé"} onClick={() => void verifierLOrthographe()}>
          {"Vérifier l'orthographe"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void ok()}>
          {"OK"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
