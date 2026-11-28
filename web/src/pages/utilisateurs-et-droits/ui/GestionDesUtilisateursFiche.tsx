import { useState } from 'react';
import { fermer } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine FEN_Utilisateur (« Création/Modification d'un utilisateur »), lot L12 — Utilisateurs et droits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function GestionDesUtilisateursFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function creer() {
    // Règle d'origine : [FEN_Utilisateur/BTN_Creer.Clic/R1] si VerifierChamp() ET C_Groupe::Charger(COMBO_Groupe) <> Null ET PAS (InstUtilisateur:EnregistreNouveau(gsProvider)) → le message « Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R1] si PAS VérifieExpressionRégulière(SAI_Login, "[a-zA-Z0-9]{4,20}") → le message « Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R2] si PAS VérifieExpressionRégulière(SAI_Password, "[a-zA-Z0-9]{0,20}") → le message « Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R3] si SAI_Password <> SAI_Password2 → le message « La confirmation du mot de passe est erronée. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R4] si COMBO_Groupe = "" → le message « [ChaîneConstruit("Veuillez choisir le groupe d'utilisateurs auquel appartiendra %1.", SAI_Login)] » est affiché
    // Règle d'origine : [Utilisateur/EnregistreNouveau/R1] si bEstDansMySQL ET HTrouve() → `InstUtilisateur:EnregistreNouveau` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Groupe/Supprimer/R1] si HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe) → le message « Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci. » est affiché
    // Règle d'origine : [Utilisateur/MySQLNouveau/R3] si P_Provider = hAccèsHFClientServeur ET HAjouteUtilisateur(con) = Faux → le message « Problème à la création d'un utilisateur MySQL : [HErreurInfo()] » est affiché
    // À reprendre : création Utilisateur (table absente du modèle)
    // À reprendre : suppression Utilisateur (table absente du modèle)
    // À reprendre : suppression Groupe (table absente du modèle)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : appel VerifierChamp
    // À reprendre : appel C_Groupe::Charger
    // À reprendre : appel InstUtilisateur:EnregistreNouveau
    // À reprendre : appel ferme
    fermer();
  }

  async function modifier() {
    // Règle d'origine : [FEN_Utilisateur/BTN_Modifier.Clic/R1] si VerifierChamp() ET C_Groupe::Charger(COMBO_Groupe) <> Null ET PAS (InstUtilisateur:EnregistreModifications(gsProvider)) → le message « Erreur lors de la modification de l'utilisateur : [HErreurInfo()] » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R1] si PAS VérifieExpressionRégulière(SAI_Login, "[a-zA-Z0-9]{4,20}") → le message « Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R2] si PAS VérifieExpressionRégulière(SAI_Password, "[a-zA-Z0-9]{0,20}") → le message « Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R3] si SAI_Password <> SAI_Password2 → le message « La confirmation du mot de passe est erronée. » est affiché
    // Règle d'origine : [FEN_Utilisateur/VerifierChamp/R4] si COMBO_Groupe = "" → le message « [ChaîneConstruit("Veuillez choisir le groupe d'utilisateurs auquel appartiendra %1.", SAI_Login)] » est affiché
    // À reprendre : modification Utilisateur (table absente du modèle)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel VerifierChamp
    // À reprendre : appel C_Groupe::Charger
    // À reprendre : appel InstUtilisateur:EnregistreModifications
    // À reprendre : appel Ferme
    // À reprendre : appel Erreur
    fermer();
  }

  return (
    <Dialogue titre={"Création/Modification d'un utilisateur"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"FEN_Utilisateur"}>
      <h1>{"Création/Modification d'un utilisateur"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Login (nom d'utilisateur)"}</span>
          <input data-testid={"SAI_Login"} value={values["SAI_Login"] ?? ''} onChange={(event) => change("SAI_Login", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mot de passe"}</span>
          <input data-testid={"SAI_Password"} value={values["SAI_Password"] ?? ''} onChange={(event) => change("SAI_Password", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Confirmation du mot de passe"}</span>
          <input data-testid={"SAI_Password2"} value={values["SAI_Password2"] ?? ''} onChange={(event) => change("SAI_Password2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"SAI_Nom"} value={values["SAI_Nom"] ?? ''} onChange={(event) => change("SAI_Nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"SAI_Prénom"} value={values["SAI_Prénom"] ?? ''} onChange={(event) => change("SAI_Prénom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupe d'utilisateurs"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_Groupe"} value={values["COMBO_Groupe"] ?? ''} onChange={(event) => change("COMBO_Groupe", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_Superviseur"} checked={values["INT_Superviseur"] === 'true'} onChange={(event) => change("INT_Superviseur", String(event.target.checked))} />
          {"Options"}
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"BTN_Annuler"} onClick={() => void annuler()}>
          {"Annuler"}
        </button>
        <button type="button" data-testid={"BTN_Créer"} onClick={() => void creer()}>
          {"Créer"}
        </button>
        <button type="button" data-testid={"BTN_Modifier"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
