import { useState } from 'react';

/**
 * Écran d'origine Interne gestion pieces jointes (« Interne gestion pieces jointes »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function InterneGestionPiecesJointes() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function ajouter() {
    // Règle d'origine : [DIA-R1] si PAS (Majuscule(sFichier) [= Majuscule(Fonctions_Internes.sCheminRacine_Pieces_Jointes)) → le message « Les pièces jointes doivent être sélectionnées dans : [Fonctions_Internes.sCheminRacine_Pieces_Jointes] » est affiché
    // À reprendre : dialogue Erreur
    // À reprendre : appel Ajouter_Piece_Jointe
    setMessage("« Ajouter » : à réaliser.");
  }

  async function enlever() {
    // À reprendre : appel Enlever_Piece_Jointe
    setMessage("« Enlever » : à réaliser.");
  }

  async function voirPieceJointe() {
    // À reprendre : appel Voir_Piece_Jointe
    setMessage("« Voir pièce jointe » : à réaliser.");
  }

  return (
    <section className="screen" data-page={"interne-gestion-pieces-jointes"}>
      <h1>{"interne-gestion-pieces-jointes"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Arborescence"}</span>
          <input value={values["Chemin_Partiel"] ?? ''} onChange={(event) => change("Chemin_Partiel", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Extension"}</span>
          <input value={values["Fichier"] ?? ''} onChange={(event) => change("Fichier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPieceJointe"}</span>
          <input value={values["IDPieceJointe"] ?? ''} onChange={(event) => change("IDPieceJointe", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ext"}</span>
          <input value={values["Extension"] ?? ''} onChange={(event) => change("Extension", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Modification"}</span>
          <input value={values["Date_Modif"] ?? ''} onChange={(event) => change("Date_Modif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ajout"}</span>
          <input value={values["Date_Ajout"] ?? ''} onChange={(event) => change("Date_Ajout", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Opérateur"}</span>
          <input value={values["Operateur"] ?? ''} onChange={(event) => change("Operateur", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" onClick={() => void voirPieceJointe()}>
          {"Voir pièce jointe"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
