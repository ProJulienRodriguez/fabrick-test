import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { drmCompteursAlcoolMensuelGateway, type EtatDepotDrm, type IssueDepotDrm } from '../../../entities/drm-compteurs-alcool-mensuel';
import {
  Aide,
  Avis,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Champ,
  ElementListe,
  FilAriane,
  Grille,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  ListeElements,
  Pile,
  Repli,
  Saisie,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { DialogueSaisie, Message, QuestionOuiNon } from '../../../shared/ui';
import { corpsValiderDepot, estAaaamm, libelleAaaamm, titreDepot } from '../model/depot-drm';
import './declarations-reglementaires.css';

/** Délai entre « Enregistré. » et la fermeture de la page (le `ferme()` d'origine), comme les autres pages. */
const DELAI_FERMETURE_MS = 1200;

type TonMessage = 'info' | 'succes' | 'avertissement' | 'erreur';

/** Question Oui/Non en cours et suite donnée au « Oui ». */
interface QuestionEnCours {
  texte: string;
  surOui: () => void;
}

/** Saisie du mot de passe en cours et suite donnée au mot de passe saisi. */
interface SaisieEnCours {
  texte: string;
  surMotDePasse: (motDePasse: string) => void;
}

/**
 * Validation du dépôt de la DRM (lot L3 — Déclarations réglementaires).
 *
 * Règles d'origine, toutes appliquées par le serveur (CONTRAT-LOT.md, valider-depot-drm et devalider-depot-drm) ;
 * la page pose les questions et affiche les messages de l'API tels quels :
 * - [DR-R1] mois du mois à valider hors 1 à 12 → « Mois invalide » ;
 * - [DR-R2] année du mois à valider hors 1980 à 2100 → « Mois invalide » ;
 * - [DR-R3] mois à valider postérieur au mois du jour → « Mois de régie actuel … Validation dépôt DRM pour le mois de … non autorisé ! » ;
 * - [DR-R4] « Confirmez-vous la validation du dépôt de DRM pour le mois de … ? » (Oui/Non) ;
 * - [COM-R7], [COM-R127] à [COM-R138] contrôles du paramètre écrit (port « paramètres », DEC-13) : message 400 tel quel ;
 * - [DR-R5] / [COM-R6] « Dévalider » demande le mot de passe de niveau 3 ; refus « Accès protégé niveau 3 refusé. » ;
 * - [DR-R6] / [DR-R7] dernier mois validé invalide → « Mois invalide » ;
 * - [DR-R8] « Confirmez-vous la dévalidation du dépôt de DRM du mois de … ? » (Non par défaut).
 */
export default function ValidationDuDepotDeLaDrm() {
  const depot = useGateway(drmCompteursAlcoolMensuelGateway);
  const [libelleValide, setLibelleValide] = useState('');
  const [libelleAValider, setLibelleAValider] = useState('');
  const [moisAValider, setMoisAValider] = useState('');
  const [premiereCloture, setPremiereCloture] = useState(false);
  const [indisponible, setIndisponible] = useState(false);
  const [termine, setTermine] = useState(false);
  const [message, setMessage] = useState<{ texte: string; ton: TonMessage } | null>(null);
  const [question, setQuestion] = useState<QuestionEnCours | null>(null);
  const [saisie, setSaisie] = useState<SaisieEnCours | null>(null);
  /** Mois de régie actuel (RAD_VALIDE l. 154 : gdate), donné par le serveur qui l'applique dans [DR-R3]. */
  const [moisRegie, setMoisRegie] = useState('');

  function afficherEtat(etat: EtatDepotDrm) {
    setLibelleValide(etat.libelleMoisValide);
    setLibelleAValider(etat.libelleMoisAValider);
    setMoisAValider(etat.moisAValider);
    setPremiereCloture(etat.premiereCloture);
    setMoisRegie(etat.libelleMoisRegie ?? '');
  }

  /*
   * Ouverture (fin d'initialisation → Renvoi_DernierMoisValide) : dernier mois validé (« Aucun » à la première
   * clôture), mois à valider, « Dévalider » grisé et calendrier visible à la première clôture.
   * Écart signalé : si le paramètre n'est pas défini, l'origine ferme l'écran sans message ; ici le message de
   * l'API est affiché et Valider / Dévalider sont désactivés.
   */
  useEffect(() => {
    depot
      .lireDepotDrm()
      .then((etat) => {
        setLibelleValide(etat.libelleMoisValide);
        setLibelleAValider(etat.libelleMoisAValider);
        setMoisAValider(etat.moisAValider);
        setPremiereCloture(etat.premiereCloture);
        setMoisRegie(etat.libelleMoisRegie ?? '');
      })
      .catch((cause: Error) => {
        setIndisponible(true);
        setMessage({ texte: cause.message, ton: 'erreur' });
      });
  }, [depot]);

  /** Écriture réussie : « Enregistré. », puis la page se ferme (`ferme()` d'origine). */
  function enregistre(etat: EtatDepotDrm) {
    afficherEtat(etat);
    setTermine(true);
    setMessage({ texte: 'Enregistré.', ton: 'succes' });
    window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
  }

  function erreur(cause: unknown) {
    setMessage({ texte: cause instanceof Error ? cause.message : String(cause), ton: 'erreur' });
  }

  /** Suite d'une réponse de validation : enregistré, ou question [DR-R4] renvoyée par le serveur. */
  function traiterIssueValider(issue: IssueDepotDrm) {
    if (issue.statut === 'fait') {
      enregistre(issue.etat);
      return;
    }
    // [DR-R4] Oui : renvoyer avec confirme ; Non : rien (RepriseSaisie).
    setQuestion({ texte: issue.question, surOui: () => void validerConfirme() });
  }

  /**
   * « Valider (Entrée) » (RAD_VALIDE) : contrôles [DR-R1] à [DR-R3] par le serveur sans écriture, puis la question
   * [DR-R4] ; seul le « Oui » envoie la validation.
   */
  async function valider() {
    setMessage(null);
    try {
      const { question: texte } = await depot.questionValidationDepotDrm(corpsValiderDepot(premiereCloture, moisAValider, false));
      setQuestion({ texte, surOui: () => void validerConfirme() });
    } catch (cause) {
      // [DR-R1], [DR-R2], [DR-R3] : message de l'API tel quel.
      erreur(cause);
    }
  }

  /** Réponse « Oui » à [DR-R4] : Parametre_Ecrit du mois à valider. */
  async function validerConfirme() {
    setMessage(null);
    try {
      traiterIssueValider(await depot.validerDepotDrm(corpsValiderDepot(premiereCloture, moisAValider, true)));
    } catch (cause) {
      // [DR-R1], [DR-R2], [DR-R3], [COM-R127] à [COM-R138] : message de l'API tel quel.
      erreur(cause);
    }
  }

  /** Suite d'une réponse de dévalidation : enregistré, mot de passe [COM-R6] ou question [DR-R8]. */
  function traiterIssueDevalider(issue: IssueDepotDrm, motDePasse: string | undefined) {
    if (issue.statut === 'fait') {
      enregistre(issue.etat);
      return;
    }
    if (issue.statut === 'autorisation_requise') {
      // [DR-R5] / [COM-R6] : mot de passe vide → la saisie se ferme sans message (contrat).
      setSaisie({
        texte: issue.question,
        surMotDePasse: (saisi) => {
          if (saisi.trim() !== '') void devalider(saisi);
        },
      });
      return;
    }
    // [DR-R8] Oui : renvoyer avec le mot de passe et confirme ; Non (par défaut) : rien.
    setQuestion({ texte: issue.question, surOui: () => void devalider(motDePasse, true) });
  }

  /** « Dévalider » (Demande_Autorisation(3) puis RAD_DEVALIDE). */
  async function devalider(motDePasse?: string, confirme = false) {
    setMessage(null);
    try {
      const corps = { ...(motDePasse ? { motDePasse } : {}), ...(confirme ? { confirme: true as const } : {}) };
      traiterIssueDevalider(await depot.devaliderDepotDrm(corps), motDePasse);
    } catch (cause) {
      // « Accès protégé niveau 3 refusé. », [DR-R6], [DR-R7], [COM-R127] à [COM-R138] : message de l'API tel quel.
      erreur(cause);
    }
  }

  /** « Sortir (Echap) » : ferme la page sans rien enregistrer. */
  function sortir() {
    fermer();
  }

  /** Calendrier : choix du mois à valider (première clôture), repris s'il revient au format AAAAMM. */
  function calendrier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrir('selection-de-mois-et-annee', { AAAAMM: moisAValider }, (retour) => {
      if (!estAaaamm(retour)) return;
      setMoisAValider(retour);
      setLibelleAValider(libelleAaaamm(retour));
    });
  }

  /** Raccourcis de la maquette : Entrée valide, Échap sort (hors dialogue, bouton et lien). */
  function touche(event: KeyboardEvent<HTMLDivElement>) {
    const cible = event.target as HTMLElement;
    if (question || saisie || cible.closest('dialog, button, a')) return;
    if (event.key === 'Enter' && !indisponible && !termine) {
      event.preventDefault();
      void valider();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      sortir();
    }
  }

  const libelleTitre = libelleAValider === '' ? '' : titreDepot(libelleAValider);

  return (
    <div data-page="validation-du-depot-de-la-drm" onKeyDown={touche}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Validation du dépôt de la DRM</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Validation du dépôt de la DRM</h1>
          <p className="page-subtitle">Valider le dépôt de la DRM d'un mois auprès des douanes, ou revenir sur le dernier dépôt validé.</p>
        </div>
      </div>
      <Message texte={message?.texte} ton={message?.ton} />
      <Pile>
        <Carte accent>
          <CarteEnTete>
            <CarteTitre>{libelleTitre || 'Dépôt de la DRM'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            Dernier dépôt validé : {libelleValide} · mois de régie actuel : {moisRegie}
          </CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="t-mois">
            <CarteEnTete>
              <CarteTitre id="t-mois">Mois de dépôt</CarteTitre>
            </CarteEnTete>
            <Aide>Les champs marqués * sont obligatoires.</Aide>
            <GrilleFormulaire>
              {/*
               * Écart avec la maquette : champ laissé modifiable (la recette le remplit) ; sa saisie n'a aucun effet,
               * comme à l'origine, où le mois validé ne vient que de l'ouverture.
               */}
              <Champ>
                <Libelle htmlFor="depot-valide">Dernier mois de dépôt DRM validé :</Libelle>
                <Saisie
                  id="depot-valide"
                  value={libelleValide}
                  aria-describedby="depot-valide-aide"
                  onChange={(event) => setLibelleValide(event.target.value)}
                />
                <Aide id="depot-valide-aide">Renseigné à l'ouverture d'après les dépôts déjà validés.</Aide>
              </Champ>
              {/* Le texte saisi n'est jamais analysé : le mois à valider ne change que par le calendrier (origine). */}
              <Champ>
                <Libelle obligatoire htmlFor="depot-a-valider">
                  Mois de dépôt DRM à valider :
                </Libelle>
                <Ligne>
                  <Saisie
                    id="depot-a-valider"
                    value={libelleAValider}
                    aria-required="true"
                    aria-describedby="depot-a-valider-aide"
                    onChange={(event) => setLibelleAValider(event.target.value)}
                  />
                  {premiereCloture && (
                    <a className="btn btn--ghost btn--small" href="#/selection-de-mois-et-annee" onClick={calendrier}>
                      <Icone nom="calendar" />
                      Calendrier
                    </a>
                  )}
                </Ligne>
                <Aide id="depot-a-valider-aide">
                  Mois de 01 à 12, année de 1980 à 2100, sans dépasser le mois de régie actuel ({moisRegie}).
                </Aide>
              </Champ>
            </GrilleFormulaire>
            <Avis role="note">
              <Icone nom="info" />
              <div id="depot-devalider-aide">
                <strong>Information</strong>
                {"Une DRM déposée ne s'actualise plus et ne s'édite plus : l'édition répond « D.R.M de [mois] [année] déjà déposée ». La dévalidation demande un mot de passe d'accès de niveau 3."}
              </div>
            </Avis>
          </Carte>
          <aside className="stack" aria-label="Messages de la validation du dépôt">
            <Repli titre="Messages de Valider et de Dévalider" open>
              <ListeElements>
                <ElementListe>
                  <Badge ton="info">Question</Badge>
                  <span className="list__main">
                    <strong>Confirmez-vous la validation du dépôt de DRM pour le mois de [mois de dépôt à valider] ?</strong>
                    <small>Valider (Entrée) · avant l'enregistrement ; « Non » abandonne la validation</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="alerte">Contrôle</Badge>
                  <span className="list__main">
                    <strong>Mois invalide</strong>
                    <small>Valider (Entrée) · mois hors de 01 à 12 ou année hors de 1980 à 2100</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="alerte">Contrôle</Badge>
                  <span className="list__main">
                    <strong>Mois de régie actuel [mois] [année] — Validation dépôt DRM pour le mois de [mois de dépôt à valider] non autorisé !</strong>
                    <small>Valider (Entrée) · mois à valider postérieur au mois de régie actuel</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="info">Question</Badge>
                  <span className="list__main">
                    <strong>Confirmez-vous la dévalidation du dépôt de DRM du mois de [dernier mois validé] ?</strong>
                    <small>Dévalider · après le contrôle d'accès ; « Non » est la réponse proposée par défaut</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Accès protégé niveau [niveau demandé] refusé.</strong>
                    <small>Dévalider · mot de passe saisi sans le niveau d'accès requis (3) ; sans autorisation, la dévalidation est interrompue</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="alerte">Contrôle</Badge>
                  <span className="list__main">
                    <strong>Mois invalide</strong>
                    <small>Dévalider · dernier mois validé hors de 01 à 12 ou année hors de 1980 à 2100</small>
                  </span>
                </ElementListe>
              </ListeElements>
            </Repli>
            <Repli titre="Messages des paramètres">
              <ListeElements>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>La famille doit être compris entre 0 et 50 caractéres</strong>
                    <small>Ouverture, Valider, Dévalider · famille du paramètre vide ou de plus de 50 caractères (le message est précédé de « Famille : [famille] Clé : [clé] »)</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>La clé doit être compris entre 0 et 50 caractéres</strong>
                    <small>Ouverture, Valider, Dévalider · clé du paramètre vide ou de plus de 50 caractères (le message est précédé de « Famille : [famille] Clé : [clé] »)</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Famille : [famille] Clé : [clé] Valeur : [valeur] La valeur doit être comprise entre 0 et 255 caractéres</strong>
                    <small>Valider, Dévalider · valeur du paramètre de plus de 255 caractères</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide</strong>
                    <small>Ouverture, Valider, Dévalider · paramètre inconnu des définitions</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] doit être un booléen (0,1)</strong>
                    <small>Valider, Dévalider · paramètre booléen d'une autre valeur que 0 ou 1</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] doit être numérique</strong>
                    <small>Valider, Dévalider · paramètre numérique non numérique</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]</strong>
                    <small>Valider, Dévalider · trop de décimales</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] a comme borne minimum : [borne minimum]</strong>
                    <small>Valider, Dévalider · valeur numérique ou date sous la borne minimum</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] a comme borne maximum : [borne maximum]</strong>
                    <small>Valider, Dévalider · valeur numérique ou date au-dessus de la borne maximum</small>
                  </span>
                </ElementListe>
                <ElementListe>
                  <Badge ton="danger">Erreur</Badge>
                  <span className="list__main">
                    <strong>Le paramètre [titre] doit être une date</strong>
                    <small>Valider, Dévalider · paramètre date dont la valeur n'est pas une date</small>
                  </span>
                </ElementListe>
              </ListeElements>
            </Repli>
          </aside>
        </Grille>
      </Pile>
      <CartePied>
        <span className="spacer"></span>
        <Bouton variante="principal" aria-keyshortcuts="Enter" disabled={indisponible || termine} onClick={() => void valider()}>
          <Icone nom="check" />
          Valider (Entrée)
        </Bouton>
        {/* « Dévalider » grisé à la première clôture (fin d'initialisation, l. 88). */}
        <Bouton aria-describedby="depot-devalider-aide" disabled={premiereCloture || indisponible || termine} onClick={() => void devalider()}>
          <Icone nom="lock" />
          Dévalider
        </Bouton>
        <Bouton aria-keyshortcuts="Escape" onClick={sortir}>
          <Icone nom="x" />
          Sortir (Echap)
        </Bouton>
      </CartePied>
      {question && (
        <QuestionOuiNon
          question={question.texte}
          onOui={() => {
            const suite = question.surOui;
            setQuestion(null);
            suite();
          }}
          onNon={() => setQuestion(null)}
        />
      )}
      {saisie && (
        <DialogueSaisie
          titre="Accès protégé niveau 3"
          texte={saisie.texte}
          etiquette="Mot de passe :"
          masque
          onValider={(valeur) => {
            const suite = saisie.surMotDePasse;
            setSaisie(null);
            suite(valeur);
          }}
          onAnnuler={() => setSaisie(null)}
        />
      )}
    </div>
  );
}
