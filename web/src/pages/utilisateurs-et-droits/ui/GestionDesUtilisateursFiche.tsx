import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway, type GroupeUtilisateurs, type SaisieCompteUtilisateur } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Dialogue, Message } from '../../../shared/ui';

/** Résultat rendu à l'appelant (Gestion des utilisateurs) après une écriture réussie : il affiche « Enregistré. ». */
const ENREGISTRE = 'enregistre';

interface Fiche {
  login: string;
  motDePasse: string;
  confirmation: string;
  nom: string;
  prenom: string;
  codeGroupe: string;
  superviseur: boolean;
}

const FICHE_VIDE: Fiche = { login: '', motDePasse: '', confirmation: '', nom: '', prenom: '', codeGroupe: '', superviseur: false };

/**
 * Saisie envoyée au serveur (EcranVersFichier). En modification, mot de passe et confirmation laissés vides :
 * le mot de passe n'est pas changé (l'empreinte ne se réaffiche pas, alors qu'à l'origine Mot de passe est relu
 * et recopié dans Confirmation du mot de passe ; écart signalé).
 */
function versSaisie(fiche: Fiche, enModification: boolean): SaisieCompteUtilisateur {
  const inchange = enModification && fiche.motDePasse === '' && fiche.confirmation === '';
  return {
    Login: fiche.login,
    Nom: fiche.nom,
    Prenom: fiche.prenom,
    CodeGroupe: fiche.codeGroupe,
    Superviseur: fiche.superviseur,
    ...(inchange ? {} : { motDePasse: fiche.motDePasse, confirmation: fiche.confirmation }),
  };
}

/**
 * Écran d'origine Création/Modification d'un utilisateur (Création/Modification d'un utilisateur), lot L12 — Utilisateurs et droits.
 * Ouvert par Gestion des utilisateurs : sans P_Utilisateur, plan 1 (création, login modifiable) ;
 * avec P_Utilisateur, plan 2 (modification, login grisé).
 */
export default function GestionDesUtilisateursFiche() {
  const comptes = useGateway(sysCompteurJDBGateway);
  const valeurs = useValeursDialogue();
  const pUtilisateur = typeof valeurs.P_Utilisateur === 'string' ? valeurs.P_Utilisateur : '';
  const enModification = pUtilisateur !== '';
  const [fiche, setFiche] = useState<Fiche>(FICHE_VIDE);
  const [groupes, setGroupes] = useState<GroupeUtilisateurs[]>([]);
  const [message, setMessage] = useState('');
  const change = <K extends keyof Fiche>(nom: K, valeur: Fiche[K]) => setFiche((courante) => ({ ...courante, [nom]: valeur }));

  useEffect(() => {
    void (async () => {
      try {
        // Groupe d'utilisateurs : groupes d'utilisateurs.
        const lus = await comptes.listerGroupes();
        setGroupes(lus);
        const premier = lus[0];
        if (!enModification && premier !== undefined) {
          // Hypothèse (DECISIONS.md, liste déroulante sans valeur initiale documentée) : en création, le premier groupe lu
          // est sélectionné si le groupe est encore vide ; l'option « — » reste sélectionnable et [UTI-R5] reste au serveur.
          setFiche((courante) => (courante.codeGroupe === '' ? { ...courante, codeGroupe: premier.CodeGroupe } : courante));
        }
        if (enModification) {
          // Déclarations globales : HLitRecherchePremier(Utilisateur, Login, P_Utilisateur) puis FichierVersEcran.
          const compte = await comptes.lireUtilisateur(pUtilisateur);
          setFiche({ ...FICHE_VIDE, login: compte.Login, nom: compte.Nom, prenom: compte.Prenom, codeGroupe: compte.CodeGroupe, superviseur: compte.Superviseur });
        }
      } catch (cause) {
        setMessage((cause as Error).message);
      }
    })();
  }, [pUtilisateur]);

  // Annuler : ferme().
  function annuler() {
    fermer();
  }

  async function creer() {
    // Contrôles tenus par le serveur (POST /api/utilisateurs/creer, domain/rules/utilisateurs.ts) ; son message s'affiche tel quel :
    // Règle d'origine : [UTI-R2] si PAS VérifieExpressionRégulière(Login (nom d'utilisateur), "[a-zA-Z0-9]{4,20}") → le message « Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères. » est affiché
    // Règle d'origine : [UTI-R3] si PAS VérifieExpressionRégulière(Mot de passe, "[a-zA-Z0-9]{0,20}") → le message « Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères. » est affiché
    // Règle d'origine : [UTI-R4] si Mot de passe <> Confirmation du mot de passe → le message « La confirmation du mot de passe est erronée. » est affiché
    // Règle d'origine : [UTI-R5] si Groupe d'utilisateurs = "" → le message « [ChaîneConstruit("Veuillez choisir le groupe d'utilisateurs auquel appartiendra %1.", Login (nom d'utilisateur))] » est affiché
    // Règle d'origine : [UTI-R1] si VerifierChamp() ET C_Groupe::Charger(Groupe d'utilisateurs) <> Null ET PAS (InstUtilisateur:EnregistreNouveau(gsProvider)) → le message « Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre. » est affiché
    // Règle d'origine : [COM-R308] si bEstDansMySQL ET HTrouve() → `InstUtilisateur:EnregistreNouveau` renvoie Faux (login déjà présent, traduit par [UTI-R1] au serveur).
    // À reprendre : [COM-R309] « Des utilisateurs sont associés à ce groupe… » : contrôle de C_Groupe:Supprimer, sans lien établi avec Créer (code de C_Utilisateur absent, DEC-11).
    // Hors périmètre (DECISIONS.md, « Périmètre du lot L12 ») : [COM-R310] création d'un utilisateur MySQL (HAjouteUtilisateur).
    setMessage('');
    try {
      await comptes.creerUtilisateur(versSaisie(fiche, false));
    } catch (cause) {
      setMessage((cause as Error).message);
      return;
    }
    // Origine : l'enregistrement du nouvel utilisateur a réussi → ferme().
    fermer(ENREGISTRE);
  }

  async function modifier() {
    // Mêmes contrôles VerifierChamp ([UTI-R2] à [UTI-R5]) au serveur (POST /api/utilisateurs/modifier), puis :
    // Règle d'origine : [UTI-R6] si VerifierChamp() ET C_Groupe::Charger(Groupe d'utilisateurs) <> Null ET PAS (InstUtilisateur:EnregistreModifications(gsProvider)) → le message « Erreur lors de la modification de l'utilisateur : [HErreurInfo()] » est affiché
    // (le détail HErreurInfo() n'est pas renvoyé par le serveur : détail technique).
    setMessage('');
    try {
      await comptes.modifierUtilisateur(versSaisie(fiche, true));
    } catch (cause) {
      setMessage((cause as Error).message);
      return;
    }
    // Origine : l'enregistrement des modifications a réussi → Ferme().
    fermer(ENREGISTRE);
  }

  return (
    <Dialogue titre={"Création/Modification d'un utilisateur"} onFermer={annuler} actions={null}>
      <section className="screen" data-page={"gestion-des-utilisateurs-fiche"}>
        <p>{"Renseignez les champs concernant l'utilisateur"}</p>
        <form className="form" onSubmit={(event) => event.preventDefault()}>
          <label className="field">
            <span>{"Login (nom d'utilisateur)"}</span>
            <input value={fiche.login} disabled={enModification} autoComplete="off" onChange={(event) => change('login', event.target.value)} />
          </label>
          <label className="field">
            <span>{"Mot de passe"}</span>
            <input type="password" value={fiche.motDePasse} autoComplete="new-password" onChange={(event) => change('motDePasse', event.target.value)} />
          </label>
          <label className="field">
            <span>{"Confirmation du mot de passe"}</span>
            <input type="password" value={fiche.confirmation} autoComplete="new-password" onChange={(event) => change('confirmation', event.target.value)} />
          </label>
          <label className="field">
            <span>{"Nom"}</span>
            <input value={fiche.nom} onChange={(event) => change('nom', event.target.value)} />
          </label>
          <label className="field">
            <span>{"Prénom"}</span>
            <input value={fiche.prenom} onChange={(event) => change('prenom', event.target.value)} />
          </label>
          <label className="field">
            <span>{"Groupe d'utilisateurs"}</span>
            <select value={fiche.codeGroupe} onChange={(event) => change('codeGroupe', event.target.value)}>
              <option value="">—</option>
              {groupes.map((groupe) => (
                <option key={groupe.CodeGroupe} value={groupe.CodeGroupe}>
                  {groupe.CodeGroupe}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="field">
            <legend>{"Options"}</legend>
            <label className="check">
              <input
                type="checkbox"
                aria-label="Options : superviseur"
                checked={fiche.superviseur}
                onChange={(event) => change('superviseur', event.target.checked)}
              />
              {"Superviseur"}
            </label>
          </fieldset>
        </form>
        <div className="actions">
          <button type="button" className="btn" onClick={annuler}>
            {"Annuler"}
          </button>
          {/* Plan 1 (création) : « Créer » ; plan 2 (modification) : « Modifier ». */}
          {enModification ? (
            <button type="button" className="btn btn--primary" onClick={() => void modifier()}>
              {"Modifier"}
            </button>
          ) : (
            <button type="button" className="btn btn--primary" onClick={() => void creer()}>
              {"Créer"}
            </button>
          )}
        </div>
        {message && <Message texte={message} ton="erreur" />}
      </section>
    </Dialogue>
  );
}
