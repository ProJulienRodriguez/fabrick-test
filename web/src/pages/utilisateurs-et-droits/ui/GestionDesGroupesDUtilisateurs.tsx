// Écran converti du prototype (page Gestion des groupes d'utilisateurs) : balisage du prototype validé, branché sur le port des groupes.
import { useEffect, useState, type ChangeEvent } from 'react';
import { sysCompteurJDBGateway, type GroupeUtilisateurs } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Message } from '../../../shared/ui';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, Choix, GrilleFormulaire, Icone, Libelle, Saisie } from '../../../shared/ds';

/** Convention de l'application après une écriture réussie : aucun message de succès à l'origine. */
const ENREGISTRE = 'Enregistré.';

/**
 * Délai entre « Enregistré. » et la fermeture de l'écran après « Créer » réussi (origine : Ferme()) :
 * le temps de lire le compte rendu de l'écriture, comme l'écran de connexion.
 */
const DELAI_FERMETURE_MS = 1500;

/** Privilèges d'un interrupteur d'origine : [1] lecture, [2] écriture, [3] suppression. */
type Droits = readonly [boolean, boolean, boolean];
const SANS_DROITS: Droits = [false, false, false];

/** Action de SEL_Action : « Modifier un groupe existant » ou « Créer un nouveau groupe ». */
type Action = 'modifier' | 'creer';

type Avis = { texte: string; ton: 'succes' | 'erreur' } | null;

/** Texte d'une erreur levée par le port : le message de l'API, tel quel. */
const texteErreur = (cause: unknown) => (cause instanceof Error ? cause.message : String(cause));

/**
 * Procédure d'origine VerifierEtatInterrupteurs : sans privilège de lecture, écriture et suppression
 * sont grisées et décochées (le serveur applique aussi cette règle, CONTRAT-LOT.md).
 */
function verifierEtatInterrupteurs(droits: Droits): Droits {
  return droits[0] ? droits : [false, false, false];
}

/** Un privilège coché ou décoché, puis VerifierEtatInterrupteurs. */
function basculer(droits: Droits, rang: number, coche: boolean): Droits {
  const valeur = (i: number) => (i === rang ? coche : droits[i]);
  return verifierEtatInterrupteurs([valeur(0), valeur(1), valeur(2)]);
}

const droitsDuGroupe =(groupe: GroupeUtilisateurs): Droits =>
  verifierEtatInterrupteurs([groupe.DroitLecture, groupe.DroitEcriture, groupe.DroitSuppression]);

/** Liste des groupes après une modification : le groupe enregistré remplace sa ligne. */
const remplacerGroupe = (groupes: GroupeUtilisateurs[], groupe: GroupeUtilisateurs) =>
  groupes.map((g) => (g.CodeGroupe === groupe.CodeGroupe ? groupe : g));

const versGroupe =(codeGroupe: string, droits: Droits): GroupeUtilisateurs => ({
  CodeGroupe: codeGroupe,
  DroitLecture: droits[0],
  DroitEcriture: droits[1],
  DroitSuppression: droits[2],
});

/**
 * Écran d'origine Gestion des groupes d'utilisateurs (« Gestion des groupes d'utilisateurs »), lot L12 — Utilisateurs et droits.
 * Ouvert depuis Gestion des utilisateurs (« Gestion des groupes »).
 *
 * gbGestionDroits (global d'origine) est pris à Vrai : la cible gère les droits en interne (DEC-18) ; l'action
 * « Créer un nouveau groupe » et les privilèges de création sont donc toujours affichés.
 * Écarts signalés sans être corrigés (DECISIONS.md, question L12 sur l'écran des groupes) : l'origine s'ouvre sur
 * le plan de création, la page sur la modification (maquette) ; le 4e interrupteur de la maquette n'existe pas à
 * l'origine (3 privilèges) et n'est pas envoyé.
 * Déduction : les listes d'origine LISTE_MODIF_Groupe et LISTE_SUPPR_Groupe sont remplacées par le champ du nom du
 * groupe (la maquette n'a qu'un champ) ; comme une liste d'origine, il désigne d'abord le premier groupe lu.
 */
export default function GestionDesGroupesDUtilisateurs() {
  const comptes = useGateway(sysCompteurJDBGateway);
  const [groupes, setGroupes] = useState<GroupeUtilisateurs[]>([]);
  const [action, setAction] = useState<Action>('modifier');
  const [codeGroupe, setCodeGroupe] = useState('');
  const [droitsModif, setDroitsModif] = useState<Droits>(SANS_DROITS);
  const [droitsCreer, setDroitsCreer] = useState<Droits>(SANS_DROITS);
  const [modifierGrise, setModifierGrise] = useState(false);
  const [enCours, setEnCours] = useState(false);
  const [message, setMessage] = useState<Avis>(null);
  const [fermeture, setFermeture] = useState(false);

  useEffect(() => {
    if (!fermeture) return undefined;
    const minuteur = window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
    return () => window.clearTimeout(minuteur);
  }, [fermeture]);

  /** Choix d'un groupe (origine : LISTE_MODIF_Groupe, sélection d'une ligne) : ses privilèges sont relus. */
  function choisirGroupe(groupe: GroupeUtilisateurs) {
    setCodeGroupe(groupe.CodeGroupe);
    setDroitsModif(droitsDuGroupe(groupe));
    // Écart : l'origine grise « Modifier » à la sélection d'une ligne ; ici le groupe se désigne en saisissant
    // son nom, et « Modifier » n'est grisé qu'après une modification réussie (jusqu'au prochain changement de privilège).
  }

  // Procédure d'origine refreshListes : relit les groupes et se place sur le premier (taDébut).
  async function refreshListes() {
    try {
      const lus = await comptes.listerGroupes();
      setGroupes(lus);
      if (lus.length > 0) choisirGroupe(lus[0]);
    } catch (cause) {
      setMessage({ texte: texteErreur(cause), ton: 'erreur' });
    }
  }

  useEffect(() => {
    void refreshListes();
  }, []);

  // SEL_Action — à chaque modification : affiche le plan de l'action choisie.
  function changerAction(event: ChangeEvent<HTMLInputElement>) {
    setAction(event.target.value === 'creer' ? 'creer' : 'modifier');
  }

  function changerCode(valeur: string) {
    setCodeGroupe(valeur);
    if (action !== 'modifier') return;
    const groupe = groupes.find((g) => g.CodeGroupe === valeur);
    if (groupe) setDroitsModif(droitsDuGroupe(groupe));
  }

  // INT_MODIF_Droits — à chaque modification : « Modifier » redevient actif, puis VerifierEtatInterrupteurs.
  function changerDroitModif(rang: number, coche: boolean) {
    setDroitsModif((actuels) => basculer(actuels, rang, coche));
    setModifierGrise(false);
  }

  // INT_CREER_Droits — à chaque modification : VerifierEtatInterrupteurs.
  function changerDroitCreer(rang: number, coche: boolean) {
    setDroitsCreer((actuels) => basculer(actuels, rang, coche));
  }

  /** Propriétés d'un interrupteur relié à un privilège ; écriture et suppression grisées sans lecture. */
  function interrupteur(droits: Droits, rang: number, changer: (rang: number, coche: boolean) => void) {
    return {
      checked: droits[rang],
      disabled: rang > 0 && !droits[0],
      className: droits[rang] ? 'switch' : 'switch switch--off',
      onChange: (event: ChangeEvent<HTMLInputElement>) => changer(rang, event.target.checked),
    };
  }

  async function ecrire(operation: () => Promise<void>) {
    if (enCours) return;
    setMessage(null);
    setEnCours(true);
    try {
      await operation();
    } catch (cause) {
      setMessage({ texte: texteErreur(cause), ton: 'erreur' });
    } finally {
      setEnCours(false);
    }
  }

  function fermerAction() {
    fermer();
  }

  async function modifier() {
    // Règle d'origine : [COM-R311] si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) ET PAS (HModifie(Groupe)) → le message « Echec de la mise a jour du groupe d'utilisateur. » est affiché
    // Contrôle tenu par le serveur (POST /api/groupes/modifier) : son message s'affiche tel quel.
    // Déduction : sans groupe désigné (:CodeGroupe = ""), l'origine n'enregistre rien ; l'écran n'appelle pas l'API.
    // À reprendre : modification Utilisateur et requête REQ_ListeUtilisateurGroupe citées par la spécification
    // (C_Groupe:EnregistreModifications, sources absentes, DEC-11) : aucune opération du contrat ne les décrit.
    if (codeGroupe === '') return;
    await ecrire(async () => {
      const groupe = await comptes.modifierGroupe(versGroupe(codeGroupe, droitsModif));
      setGroupes((actuels) => remplacerGroupe(actuels, groupe));
      // Origine : Modifier..Etat = grisé après l'enregistrement.
      setModifierGrise(true);
      setMessage({ texte: ENREGISTRE, ton: 'succes' });
    });
  }

  async function supprimer() {
    // Règle d'origine : [COM-R309] si HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe) → le message « Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci. » est affiché
    // Contrôle tenu par le serveur (POST /api/groupes/supprimer) : son message s'affiche tel quel.
    // À reprendre : texte du message d'information de C_Groupe:Supprimer (sources absentes, DEC-11) ;
    // « Enregistré. » (convention de l'application) le remplace.
    // Déduction : sans groupe désigné (liste d'origine vide), rien n'est supprimé ; l'écran n'appelle pas l'API.
    if (codeGroupe === '') return;
    await ecrire(async () => {
      await comptes.supprimerGroupe(codeGroupe);
      await refreshListes();
      setMessage({ texte: ENREGISTRE, ton: 'succes' });
    });
  }

  async function creer() {
    // Règle d'origine : [COM-R312] si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) → le message « Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre. » est affiché
    // Contrôle tenu par le serveur (POST /api/groupes/creer) : son message s'affiche tel quel.
    // Hypothèse (DEC-11) : nom vide refusé ; À reprendre : autres contrôles de C_Groupe:EnregistreNouveau, sources absentes.
    // Nom vide : aucun appel, l'écran reste ouvert et rien n'est vidé (décision « Créer avec un nom de groupe vide »).
    if (codeGroupe === '') return;
    await ecrire(async () => {
      await comptes.creerGroupe(versGroupe(codeGroupe, droitsCreer));
      // Enregistrement réussi : la saisie et les privilèges de création sont vidés, puis l'écran se ferme.
      // À reprendre : texte du message d'information de C_Groupe:EnregistreNouveau (sources absentes, DEC-11) ;
      // « Enregistré. » (convention de l'application) le remplace.
      setCodeGroupe('');
      setDroitsCreer(SANS_DROITS);
      setMessage({ texte: ENREGISTRE, ton: 'succes' });
      setFermeture(true);
    });
  }

  return (
      <div className="stack" id="ecran" data-page="gestion-des-groupes-d-utilisateurs">
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre>
              {codeGroupe === '' ? 'Groupe' : `Groupe ${codeGroupe}`}
            </CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            Groupe d'utilisateurs · modification des privilèges
          </CarteSousTitre>
        </div>
        <div className="grid-main">
          <Carte aria-labelledby="t-groupe">
            <CarteEnTete>
              <h3 className="card__title" id="t-groupe">
                Groupe et privilèges
              </h3>
            </CarteEnTete>
            <Aide>
              Les champs marqués * sont obligatoires.
            </Aide>
            <GrilleFormulaire>
              <div className="form-section">
                Action
              </div>
              <fieldset className="field field--full">
                <legend className="label">
                  Que voulez-vous faire ?
                </legend>
                <Libelle className="check">
                  <Choix name="g-action" value="modifier" checked={action === 'modifier'} onChange={changerAction} />
                  Modifier un groupe existant
                </Libelle>
                <Libelle className="check">
                  <Choix name="g-action" value="creer" checked={action === 'creer'} onChange={changerAction} />
                  Créer un nouveau groupe
                </Libelle>
              </fieldset>
              <div className="form-section">
                Groupe
              </div>
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="g-code">
                  Nom du groupe d'utilisateurs
                </Libelle>
                <Saisie id="g-code" aria-required="true" aria-describedby="g-code-aide" value={codeGroupe} onChange={(event) => changerCode(event.target.value)} />
                <Aide id="g-code-aide">
                  Nom unique : un nom déjà utilisé est refusé à la création.
                </Aide>
              </Champ>
              <div className="form-section">
                Privilèges du groupe d'utilisateurs
              </div>
              <fieldset className="field field--full">
                <legend className="label">
                  Privilèges du groupe d'utilisateurs (modification)
                </legend>
                {/* INT_MODIF_Droits : [1] DroitLecture, [2] DroitEcriture, [3] DroitSuppression (les libellés de la maquette étaient des exemples). */}
                <Libelle className="check">
                  <Case {...interrupteur(droitsModif, 0, changerDroitModif)} />
                  Lecture
                </Libelle>
                <Libelle className="check">
                  <Case {...interrupteur(droitsModif, 1, changerDroitModif)} />
                  Écriture
                </Libelle>
                <Libelle className="check">
                  <Case {...interrupteur(droitsModif, 2, changerDroitModif)} />
                  Suppression
                </Libelle>
                {/* Écart signalé : 4e interrupteur de la maquette, absent de l'origine (3 privilèges) ; il n'est pas envoyé. */}
                <Libelle className="check">
                  <Case className="switch switch--off" />
                  Accéder au paramétrage
                </Libelle>
              </fieldset>
            </GrilleFormulaire>
            <details className="fold">
              <summary>
                Privilèges du nouveau groupe (création)
              </summary>
              <div className="fold__body">
                <Aide id="g-creer-aide">
                  Affiché à la place des privilèges ci-dessus quand l'action « Créer un nouveau groupe » est choisie.
                </Aide>
                <fieldset className="field" aria-describedby="g-creer-aide">
                  <legend className="label">
                    Privilèges du groupe d'utilisateurs (création)
                  </legend>
                  {/* INT_CREER_Droits : [1] DroitLecture, [2] DroitEcriture, [3] DroitSuppression. */}
                  <Libelle className="check">
                    <Case {...interrupteur(droitsCreer, 0, changerDroitCreer)} />
                    Lecture
                  </Libelle>
                  <Libelle className="check">
                    <Case {...interrupteur(droitsCreer, 1, changerDroitCreer)} />
                    Écriture
                  </Libelle>
                  <Libelle className="check">
                    <Case {...interrupteur(droitsCreer, 2, changerDroitCreer)} />
                    Suppression
                  </Libelle>
                  {/* Écart signalé : 4e interrupteur de la maquette, absent de l'origine ; il n'est pas envoyé. */}
                  <Libelle className="check">
                    <Case className="switch switch--off" />
                    Accéder au paramétrage
                  </Libelle>
                </fieldset>
              </div>
            </details>
          </Carte>
          <aside className="stack" aria-label="Règles et messages du groupe">
            <Carte aria-labelledby="t-regles">
              <CarteEnTete>
                <h3 className="card__title" id="t-regles">
                  Avant de supprimer
                </h3>
              </CarteEnTete>
              <p>
                Un groupe ne se supprime que si aucun utilisateur n'y est rattaché : rattachez d'abord ses utilisateurs à un autre groupe dans la
                {" "}
                <a href="#/gestion-des-utilisateurs">
                  gestion des utilisateurs
                </a>
                {""}
                .
              </p>
            </Carte>
            <details className="fold">
              <summary>
                Messages de la gestion des groupes
              </summary>
              <div className="fold__body">
                <ul className="list">
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Échec de la mise à jour du groupe d'utilisateurs.
                      </strong>
                      <small>
                        Modifier · le groupe existe mais son enregistrement échoue
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe avant de pouvoir supprimer celui-ci.
                      </strong>
                      <small>
                        Supprimer · au moins un utilisateur rattaché au groupe
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre.
                      </strong>
                      <small>
                        Créer · nom de groupe existant
                      </small>
                    </span>
                  </li>
                </ul>
              </div>
            </details>
          </aside>
        </div>
        <CartePied>
          <span className="spacer"></span>
          <Bouton variante="principal" aria-describedby="t-groupe" disabled={modifierGrise} onClick={() => void modifier()}>
            <Icone nom="check" />
            Modifier
          </Bouton>
          <Bouton onClick={() => void creer()}>
            <Icone nom="plus" />
            Créer
          </Bouton>
          <Bouton variante="danger" onClick={() => void supprimer()}>
            <Icone nom="trash" />
            Supprimer
          </Bouton>
          <Bouton onClick={fermerAction}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
        {message && <Message texte={message.texte} ton={message.ton} />}
      </div>
  );
}
