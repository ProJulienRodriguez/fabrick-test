import { useState } from 'react';
import { fermer } from '../../../shared/router';

/**
 * Écran d'origine FEN_GestionGroupes (« Gestion des groupes d'utilisateurs »), lot L12 — Utilisateurs et droits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function GestionDesGroupesDUtilisateurs() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function modifier() {
    // Règle d'origine : [Groupe/EnregistreModifications/R1] si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) ET PAS (HModifie(Groupe)) → le message « Echec de la mise a jour du groupe d'utilisateur. » est affiché
    // À reprendre : modification Groupe (table absente du modèle)
    // À reprendre : modification Utilisateur (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel InstGroupe:EnregistreModifications
    setMessage("« Modifier » : à réaliser.");
  }

  async function supprimer() {
    // Règle d'origine : [Groupe/Supprimer/R1] si HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe) → le message « Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci. » est affiché
    // À reprendre : suppression Groupe (table absente du modèle)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel InstGroupe:Supprimer
    // À reprendre : appel refreshListes
    setMessage("« Supprimer » : à réaliser.");
  }

  async function creer() {
    // Règle d'origine : [Groupe/EnregistreNouveau/R1] si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) → le message « Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre. » est affiché
    // À reprendre : création Groupe (table absente du modèle)
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel InstGroupe:EnregistreNouveau
    // À reprendre : appel Ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FEN_GestionGroupes"}>
      <h1>{"Gestion des groupes d'utilisateurs"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_Action"} value={values["SEL_Action"] ?? ''} onChange={(event) => change("SEL_Action", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_MODIF_Droits"} checked={values["INT_MODIF_Droits"] === 'true'} onChange={(event) => change("INT_MODIF_Droits", String(event.target.checked))} />
          {"Privilèges du groupe d'utilisateur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_CREER_Droits"} checked={values["INT_CREER_Droits"] === 'true'} onChange={(event) => change("INT_CREER_Droits", String(event.target.checked))} />
          {"Privilèges du groupe d'utilisateur"}
        </label>
        <label className="field">
          <span>{"Nom du groupe d'utilisateurs"}</span>
          <input data-testid={"SAI_CodeGroupe"} value={values["SAI_CodeGroupe"] ?? ''} onChange={(event) => change("SAI_CodeGroupe", event.target.value)} />
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Fermer"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BTN_Modifier"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"BTN_Supprimer"} onClick={() => void supprimer()}>
          {"Supprimer"}
        </button>
        <button type="button" data-testid={"BTN_Créer"} onClick={() => void creer()}>
          {"Créer"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
