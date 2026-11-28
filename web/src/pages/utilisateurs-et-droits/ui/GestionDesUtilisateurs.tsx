import { useState } from 'react';
import { fermer, navigate, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine FEN_GestionUtilisateurs (« Gestion des utilisateurs »), lot L12 — Utilisateurs et droits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function GestionDesUtilisateurs() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function gestionDesGroupes() {
    navigate("gestion-des-groupes-d-utilisateurs");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function nouvelUtilisateur() {
    // À reprendre : appel refreshListUtilisateurs
    ouvrir("gestion-des-utilisateurs-fiche");
  }

  async function supprimerLUtilisateur() {
    // Règle d'origine : [Utilisateur/Supprimer/R1] si EstConnecte(:Login) → le message « L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté. » est affiché
    // Règle d'origine : [ComposantUtilisateur/ListeUtilisateursConnectes/R1] si PAS gbInitialise → le message « Le composant GPW n'a pas été initialisé avec InitialisationComposant(...) » est affiché
    // Règle d'origine : [FonctionsInternes/InitialiseConnexion/R2] si (con..BaseDeDonnées <> "" OU con..Provider = hAccèsHF7) ET PAS HChangeConnexion("*", con) → le message « Echec d'initialisation du composant GWP : Impossible de changer la connexion courante.[HErreurInfo()] » est affiché
    // À reprendre : suppression Utilisateur (table absente du modèle)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue info
    // À reprendre : appel C_Utilisateur::Charger
    // À reprendre : appel util:supprimer
    // À reprendre : appel refreshListUtilisateurs
    setMessage("« Supprimer l'utilisateur » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_GestionUtilisateurs"}>
      <h1>{"Gestion des utilisateurs"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Utilisateur"}</span>
          <input data-testid={"Utilisateur"} value={values["Utilisateur"] ?? ''} onChange={(event) => change("Utilisateur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"Nom"} value={values["Nom"] ?? ''} onChange={(event) => change("Nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prenom"}</span>
          <input data-testid={"Prenom"} value={values["Prenom"] ?? ''} onChange={(event) => change("Prenom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupe"}</span>
          <input data-testid={"Groupe"} value={values["Groupe"] ?? ''} onChange={(event) => change("Groupe", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Superviseur"} checked={values["Superviseur"] === 'true'} onChange={(event) => change("Superviseur", String(event.target.checked))} />
          {"Superviseur"}
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_GestionGroupes"} onClick={() => void gestionDesGroupes()}>
          {"Gestion des groupes"}
        </button>
        <button type="button" data-testid={"BTN_Fermer"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BTN_NouveauUtilisateur"} onClick={() => void nouvelUtilisateur()}>
          {"Nouvel utilisateur"}
        </button>
        <button type="button" data-testid={"BTN_SupprimerUtilisateur"} onClick={() => void supprimerLUtilisateur()}>
          {"Supprimer l'utilisateur"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
