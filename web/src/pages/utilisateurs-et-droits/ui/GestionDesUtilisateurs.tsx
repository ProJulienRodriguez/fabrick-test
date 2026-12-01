import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway, type CompteUtilisateur } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Message, QuestionOuiNon } from '../../../shared/ui';

/** Message de la convention de l'application après une écriture réussie (aucun message de succès à l'origine). */
const ENREGISTRE = 'Enregistré.';

/** Question d'origine de Supprimer l'utilisateur (Dialogue, cas 1 « Supprimer », cas 2 « Ne pas supprimer »). */
const QUESTION_SUPPRESSION = 'Etes-vous sûr de vouloir supprimer cet utilisateur ?';

/** Route du dialogue Création/Modification d'un utilisateur (Création/Modification d'un utilisateur). */
const FICHE = 'gestion-des-utilisateurs-fiche';

type Avis = { texte: string; ton: 'succes' | 'erreur' } | null;

/**
 * Écran d'origine Gestion des utilisateurs (Gestion des utilisateurs), lot L12 — Utilisateurs et droits.
 * Liste TABLE_Utilisateurs (Utilisateur, Nom, Prenom, Groupe, Superviseur) et ses quatre actions.
 */
export default function GestionDesUtilisateurs() {
  const comptes = useGateway(sysCompteurJDBGateway);
  const [utilisateurs, setUtilisateurs] = useState<CompteUtilisateur[]>([]);
  const [choisi, setChoisi] = useState('');
  const [question, setQuestion] = useState(false);
  const [message, setMessage] = useState<Avis>(null);

  // Procédure d'origine refreshListUtilisateurs (fin d'initialisation, après la fiche, après une suppression).
  async function refreshListUtilisateurs() {
    try {
      setUtilisateurs(await comptes.listerUtilisateurs());
    } catch (cause) {
      setMessage({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  useEffect(() => {
    void refreshListUtilisateurs();
  }, []);

  /** Retour de la fiche : la liste est relue ; une écriture réussie affiche « Enregistré. ». */
  function auRetourDeLaFiche(resultat: unknown) {
    if (resultat === 'enregistre') setMessage({ texte: ENREGISTRE, ton: 'succes' });
    void refreshListUtilisateurs();
  }

  // Nouvel utilisateur : ouvre(Création/Modification d'un utilisateur) en création, puis refreshListUtilisateurs.
  function nouvelUtilisateur() {
    setMessage(null);
    ouvrir(FICHE, {}, auRetourDeLaFiche);
  }

  // TABLE_Utilisateurs (double clic) : ouvre(Création/Modification d'un utilisateur, TABLE_Utilisateurs.Utilisateur) en modification.
  function modifierUtilisateur(login: string) {
    setChoisi(login);
    setMessage(null);
    ouvrir(FICHE, { P_Utilisateur: login }, auRetourDeLaFiche);
  }

  // Fermer : ferme().
  function fermerAction() {
    fermer();
  }

  // Supprimer l'utilisateur : sans utilisateur choisi, rien ne se passe ; sinon la question d'origine.
  function supprimerLUtilisateur() {
    if (choisi === '') return;
    setMessage(null);
    setQuestion(true);
  }

  async function confirmerSuppression() {
    setQuestion(false);
    // Règle d'origine : [COM-R313] si EstConnecte(:Login) → le message « L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté. » est affiché
    // Contrôle tenu par le serveur (POST /api/utilisateurs/supprimer) : son message s'affiche tel quel.
    // Hors périmètre (DECISIONS.md, « Périmètre du lot L12 ») : [COM-R314] (PAS gbInitialise, « Le composant GPW n'a pas été
    // initialisé avec InitialisationComposant(...) ») et [COM-R315] (HChangeConnexion, « Echec d'initialisation du composant GWP… »).
    try {
      await comptes.supprimerUtilisateur(choisi);
    } catch (cause) {
      setMessage({ texte: (cause as Error).message, ton: 'erreur' });
      return;
    }
    setChoisi('');
    setMessage({ texte: ENREGISTRE, ton: 'succes' });
    await refreshListUtilisateurs();
  }

  return (
    <section className="screen" data-page={"gestion-des-utilisateurs"}>
      <h1>{"Gestion des utilisateurs"}</h1>
      <table className="table">
        <caption>{"Liste des utilisateurs"}</caption>
        <thead>
          <tr>
            <th scope="col">{"Utilisateur"}</th>
            <th scope="col">{"Nom"}</th>
            <th scope="col">{"Prenom"}</th>
            <th scope="col">{"Groupe"}</th>
            <th scope="col">{"Superviseur"}</th>
            <th scope="col">{"Action"}</th>
          </tr>
        </thead>
        <tbody>
          {utilisateurs.map((compte) => (
            <tr key={compte.Login} aria-selected={compte.Login === choisi} onDoubleClick={() => modifierUtilisateur(compte.Login)}>
              <td>
                <label className="check">
                  <input
                    type="radio"
                    name="utilisateur"
                    aria-label="Utilisateur"
                    value={compte.Login}
                    checked={compte.Login === choisi}
                    onChange={() => setChoisi(compte.Login)}
                    onKeyDown={(event) => {
                      // Équivalent clavier du double clic d'origine.
                      if (event.key === 'Enter') modifierUtilisateur(compte.Login);
                    }}
                  />
                  {compte.Login}
                </label>
              </td>
              <td>{compte.Nom}</td>
              <td>{compte.Prenom}</td>
              <td>{compte.CodeGroupe}</td>
              <td>
                <input type="checkbox" aria-label={`Superviseur ${compte.Login}`} checked={compte.Superviseur} readOnly disabled />
              </td>
              <td>
                {/* Équivalent visible du double clic d'origine : ouvre la fiche en modification. */}
                <button
                  type="button"
                  className="btn"
                 
                  aria-label={`Modifier l'utilisateur ${compte.Login}`}
                  onClick={() => modifierUtilisateur(compte.Login)}
                >
                  {"Modifier"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="actions">
        {/* BTN_GestionGroupes : ouvre(FEN_GestionGroupes). */}
        <a className="btn" href="#/gestion-des-groupes-d-utilisateurs">
          {"Gestion des groupes"}
        </a>
        <button type="button" className="btn" onClick={fermerAction}>
          {"Fermer"}
        </button>
        <a
          className="btn"
          href="#/gestion-des-utilisateurs"
          onClick={(event) => {
            event.preventDefault();
            nouvelUtilisateur();
          }}
        >
          {"Nouvel utilisateur"}
        </a>
        <button type="button" className="btn btn--danger" onClick={supprimerLUtilisateur}>
          {"Supprimer l'utilisateur"}
        </button>
      </div>
      {message && <Message texte={message.texte} ton={message.ton} />}
      {question && <QuestionOuiNon question={QUESTION_SUPPRESSION} danger onOui={() => void confirmerSuppression()} onNon={() => setQuestion(false)} />}
    </section>
  );
}
