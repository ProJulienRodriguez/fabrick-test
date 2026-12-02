// Écran construit d'après sa maquette (docs/maquettes/fen_appliquer_bonif_degre.html, page proposée par l'IA) et branché.
import { useEffect, useState, type MouseEvent } from 'react';
import { apporteursGateway, type ApporteursGateway } from '../../../entities/apporteurs';
import { apportsGateway, type Apports, type ApportsGateway, type FiltresApports } from '../../../entities/apports';
import { societeGateway, type SocieteGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useValeursDialogue } from '../../../shared/router';
import {
  Aide,
  Avatar,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Champ,
  Espace,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Pile,
  Point,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import {
  EnTetePage,
  FilArianePage,
  Message,
  MessagesEcran,
  Pagination,
  QuestionOuiNon,
  formatNombre,
  type MessageDocumente,
} from '../../../shared/ui';
import {
  TYPE_MARCS,
  aDesBonifAAppliquer,
  actualiserFeux,
  appliquerBonif,
  calculerMinMax,
  demandeBonification,
  lireDegre,
  lireNombre,
  regrouperParApporteur,
  type EtatLigne,
  type LigneApporteur,
} from '../model/bonification';
import { FEUX_VIDES, deverrouillerTous, feuAllume, lireGestionFeux, type GestionFeux } from '../model/feux';

/**
 * Écran d'origine Appliquer la bonification de degré, lot L15 — Apports.
 *
 * Les apports non analysés de la campagne en cours, du type d'apport reçu de l'appelant et du type de produit
 * « marcs », regroupés par apporteur ; l'utilisateur saisit l'Alc. P. bonifié de chaque apporteur entre deux degrés
 * de contrôle, puis valide : le serveur applique les bonifications (CONTRAT-LOT.md,
 * `POST /api/apports/bonification-degre`, règles [COM-R42] à [COM-R44]).
 *
 * Seuils (CalculerMinMax), répartition de l'Alc. P. bonifié sur les apports (AppliquerBonif, P_ALCPBonif) et totaux
 * (CalculerTotaux) : code d'origine absent, hypothèse retenue par l'équipe (option b), voir model/bonification.ts ;
 * à revoir par l'atelier métier avec les sources d'origine.
 *
 * À reprendre :
 * - compte rendu imprimé des bonifications (état des rejets d'import du poste) : le serveur le rend
 *   (`bonificationsAppliquees`, `repartitionsARefaire`) mais la page se ferme aussitôt, comme à l'origine ;
 * - contrôles des paramètres à l'ouverture ([COM-R127] et suivantes) : ils viennent de la lecture d'un paramètre du
 *   socle, appelée par la loupe d'affichage du poste ; la page n'en garde que la documentation (repli).
 */

const TITRE = 'Appliquer la bonification de degré';
const TAILLE_PAGE = 50;

type Ton = 'info' | 'succes' | 'erreur';

interface Question {
  texte: string;
  detail?: string;
  onOui: () => void;
}

interface Ports {
  societe: SocieteGateway;
  apports: ApportsGateway;
  apporteurs: ApporteursGateway;
}

function texteErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Toutes les pages d'apports du filtre, 50 par 50 (jamais toute la table d'un coup). */
async function lireTousLesApports(port: ApportsGateway, filtres: Omit<FiltresApports, 'page' | 'taille'>): Promise<Apports[]> {
  const tous: Apports[] = [];
  let page = 1;
  let total = 1;
  while (tous.length < total) {
    const lue = await port.page({ ...filtres, page, taille: TAILLE_PAGE });
    tous.push(...lue.elements);
    total = lue.total;
    if (lue.elements.length === 0) break;
    page += 1;
  }
  return tous;
}

/**
 * ChargerDonnees : requête des apports pour la bonification (campagne en cours, type d'apport, type de produit).
 * À reprendre : le texte de la requête d'origine n'est pas dans les documents (autres critères éventuels, apports
 * annulés) ; seuls ses trois paramètres sont repris.
 */
async function chargerLignes(ports: Ports, idTypeApport: number): Promise<LigneApporteur[]> {
  // Campagne en cours : celle de la première société (même lecture que les autres pages de l'application).
  const societes = await ports.societe.list();
  const apports = await lireTousLesApports(ports.apports, {
    CAMPAGNE: societes[0]?.CampagneEnCours,
    IDAPPORT_TYPE: idTypeApport,
    TypeMLV: TYPE_MARCS,
  });
  const apporteurs = await ports.apporteurs.list();
  return regrouperParApporteur(apports, apporteurs, TYPE_MARCS);
}

function initiales(raisonSociale: string): string {
  return raisonSociale
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

/** Messages des contrôles de la bonification ([APP-R51] à [APP-R56], [COM-R42] à [COM-R44]), tels que la maquette les présente. */
const MESSAGES_CONTROLES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'Il faut saisir un degré minimum', contexte: 'Ouverture, Actualiser · degré minimum vide' },
  { nature: 'Contrôle', texte: 'Il faut saisir un degré maximum', contexte: 'Ouverture, Actualiser · degré maximum vide' },
  {
    nature: 'Contrôle',
    texte: '[code] - [apporteur] Alc. P. Bonifié inférieur au seuil de contrôle',
    contexte: 'Ouverture, Actualiser · apporteur avec apports non analysés, alcool bonifié saisi sous le minimum',
  },
  {
    nature: 'Contrôle',
    texte: '[code] - [apporteur] Alc. P. Bonifié supérieur au seuil de contrôle',
    contexte: 'Ouverture, Actualiser · apporteur avec apports non analysés, alcool bonifié saisi au-dessus du maximum',
  },
  {
    nature: 'Contrôle',
    texte: '[code] - [apporteur]: il y a des apports répartis, vous devrez procéder à une répartition',
    contexte: 'Ouverture, Actualiser · apporteur bonifié dont des apports sont répartis',
  },
  { nature: 'Contrôle', texte: 'Aucune bonification saisie', contexte: "Ouverture, Actualiser · aucun alcool bonifié différent de l'alcool total" },
  { nature: 'Contrôle', texte: 'Aucune bonification à appliquer', contexte: 'Valider · aucun apporteur bonifié' },
  { nature: 'Question', texte: 'Appliquer les bonifications à [nombre] apporteurs, sur [nombre] apports?', contexte: 'Valider · avant de modifier les apports' },
  {
    nature: 'Question',
    texte: 'Le verrouillage des apports a échoué. Un autre poste doit être en train de travailler sur les apports. Voulez vous réessayer?',
    contexte: 'Valider · apports bloqués par un autre poste',
  },
];

const PRECEDE = " (le message peut être précédé de « Famille : [famille] Clé : [clé] »)";

/** Messages des paramètres à l'ouverture (docs/specs/fen_appliquer_bonif_degre.md l. 75-96), tels que la maquette les présente. */
const MESSAGES_PARAMETRES: MessageDocumente[] = [
  ['La famille doit être comprise entre 0 et 50 caractères', `Ouverture · famille du paramètre vide ou de plus de 50 caractères${PRECEDE}`],
  ['La clé doit être comprise entre 0 et 50 caractères', `Ouverture · clé du paramètre vide ou de plus de 50 caractères${PRECEDE}`],
  ['Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères', 'Ouverture · valeur du paramètre de plus de 255 caractères'],
  ["Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", 'Ouverture · paramètre inconnu des définitions'],
  ['Le paramètre [titre] doit être un booléen (0,1)', "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1"],
  ['Le paramètre [titre] doit être numérique', 'Ouverture · paramètre numérique non numérique'],
  ['Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', 'Ouverture · trop de décimales'],
  ['Le paramètre [titre] a comme borne minimum : [borne minimum]', 'Ouverture · valeur numérique ou date sous la borne minimum'],
  ['Le paramètre [titre] a comme borne maximum : [borne maximum]', 'Ouverture · valeur numérique ou date au-dessus de la borne maximum'],
  ['Le paramètre [titre] doit être une date', "Ouverture · paramètre date dont la valeur n'est pas une date"],
].map(([texte, contexte]) => ({ nature: 'Erreur' as const, texte, contexte }));

interface PropsLigne {
  ligne: LigneApporteur;
  etat: EtatLigne;
  selectionnee: boolean;
  bonifSaisissable: boolean;
  saisie: string;
  onSelection: () => void;
  onSaisie: (texte: string) => void;
  onSortie: () => void;
}

/** Une ligne de la liste des apporteurs (six cellules à deux niveaux de la maquette). */
function LigneApporteurBonif({ ligne, etat, selectionnee, bonifSaisissable, saisie, onSelection, onSaisie, onSortie }: Readonly<PropsLigne>) {
  const id = `bonif-l${ligne.idApporteur}`;
  const grisee = etat === 'grisee';
  return (
    <tr className={selectionnee ? 'is-selected' : undefined} aria-selected={selectionnee} onClick={onSelection}>
      <td>
        <CelluleTitre>
          <Avatar>
            {initiales(ligne.raisonSociale)}
          </Avatar>
          <span>
            <strong id={id}>
              {ligne.raisonSociale}
            </strong>
            <small>
              {ligne.code}
              {' · '}
              {ligne.idApporteur}
            </small>
            {/* Couleur de fond de la ligne à l'origine (vert : bonification saisie, rouge : hors seuil), dite en texte. */}
            {etat === 'bonifiee' && (
              <Badge ton="succes">
                Bonification saisie
              </Badge>
            )}
            {etat === 'erreur' && (
              <Badge ton="danger">
                Hors seuil de contrôle
              </Badge>
            )}
          </span>
        </CelluleTitre>
      </td>
      <td className="table__num">
        <span>
          {formatNombre(ligne.nbApportsTotal)}
        </span>
        <br />
        <small className="muted">
          {formatNombre(ligne.nbNonAnalyses)}
        </small>
      </td>
      <td className="table__num">
        <strong>
          {formatNombre(ligne.alcpTotal, 2)}
          {' hl AP'}
        </strong>
        <br />
        <small className="muted">
          {formatNombre(ligne.degreMoyen, 2)}
          {' % vol.'}
        </small>
      </td>
      <td className="table__num">
        {formatNombre(ligne.alcpNonAnalyse, 2)}
        {' hl AP'}
      </td>
      <td className="table__num">
        {/* Seuils de contrôle (CalculerMinMax) : vides tant que les degrés n'ont pas été saisis. */}
        <span>
          {formatNombre(ligne.alcpMin, 2)}
        </span>
        {' · '}
        <span>
          {formatNombre(ligne.alcpMax, 2)}
        </span>
      </td>
      <td className="table__num">
        <Saisie
          inputMode="decimal"
          value={saisie}
          readOnly={grisee}
          disabled={!bonifSaisissable}
          aria-labelledby={id}
          aria-describedby={`${id}-aide`}
          onChange={(event) => onSaisie(event.target.value)}
          onBlur={onSortie}
        />
        <br />
        <small className="muted" id={`${id}-aide`}>
          {grisee ? 'Tous les apports sont analysés' : 'Alc. P. bonifié en hl AP'}
          {' · D° bonifié '}
          <span>
            {formatNombre(ligne.degreBonifMoyen, 2)}
          </span>
        </small>
      </td>
    </tr>
  );
}

export default function AppliquerBonifDegre() {
  const portSociete = useGateway(societeGateway);
  const portApports = useGateway(apportsGateway);
  const portApporteurs = useGateway(apporteursGateway);
  const valeurs = useValeursDialogue();
  const [degreMin, setDegreMin] = useState('');
  const [degreMax, setDegreMax] = useState('');
  const [lignes, setLignes] = useState<LigneApporteur[]>([]);
  const [saisies, setSaisies] = useState<Record<number, string>>({});
  const [selection, setSelection] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  // maGestionFeux et états qui en découlent (Actualiser_Feux).
  const [gestionFeux, setGestionFeux] = useState<GestionFeux>(FEUX_VIDES);
  const [etats, setEtats] = useState<EtatLigne[]>([]);
  const [bonifSaisissable, setBonifSaisissable] = useState(false);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<Ton>('info');
  const [question, setQuestion] = useState<Question | null>(null);

  /** Actualiser_Feux(bFlag) sur les lignes et les degrés donnés. */
  function recalculer(nouvelles: LigneApporteur[], min: string, max: string, depart: GestionFeux, purgerDebloquees: boolean) {
    const resultat = actualiserFeux(nouvelles, lireDegre(min), lireDegre(max), depart, purgerDebloquees);
    setGestionFeux(resultat.gestion);
    setEtats(resultat.etats);
    setBonifSaisissable(resultat.bonifSaisissable);
  }

  useEffect(() => {
    // Paramètre d'ouverture : type d'apport (nIdTypeApport), transmis par l'appelant.
    const idTypeApport = Number(valeurs.nIdTypeApport);
    // À l'ouverture : Actualiser_Feux(faux), sur une liste vide tant qu'elle n'est pas chargée.
    recalculer([], '', '', FEUX_VIDES, false);
    if (!(idTypeApport > 0)) {
      // À reprendre : type d'apport transmis par l'appelant (écran principal, L0) ; ouverte depuis le menu, la page
      // ne le reçoit pas et ne charge aucun apport.
      return;
    }
    chargerLignes({ societe: portSociete, apports: portApports, apporteurs: portApporteurs }, idTypeApport)
      .then((chargees) => {
        setLignes(chargees);
        setSaisies(Object.fromEntries(chargees.map((l) => [l.idApporteur, formatNombre(l.alcpBonif, 2)])));
        recalculer(chargees, '', '', FEUX_VIDES, false);
      })
      .catch((cause: unknown) => {
        setTon('erreur');
        setMessage(texteErreur(cause));
      });
  }, []);

  function sortieDegre() {
    // ActualiserMinMax : CalculerMinMax(degré minimum, degré maximum) (hypothèse de l'équipe, option b), puis
    // Actualiser_Feux(faux).
    const nouvelles = lignes.map((l) => calculerMinMax(l, lireDegre(degreMin), lireDegre(degreMax), TYPE_MARCS));
    setLignes(nouvelles);
    recalculer(nouvelles, degreMin, degreMax, gestionFeux, false);
  }

  function sortieBonif(ligne: LigneApporteur) {
    // Sortie de la colonne « Bonifié » : AppliquerBonif(apporteur, Alc. P. saisi) (hypothèse de l'équipe, option b),
    // puis Actualiser_Feux(faux). Une saisie non numérique laisse la ligne inchangée.
    const valeur = lireNombre(saisies[ligne.idApporteur] ?? '');
    const modifiee = valeur === undefined ? ligne : appliquerBonif(ligne, valeur, TYPE_MARCS);
    const nouvelles = lignes.map((l) => (l.idApporteur === ligne.idApporteur ? modifiee : l));
    setLignes(nouvelles);
    setSaisies((courantes) => ({ ...courantes, [ligne.idApporteur]: formatNombre(modifiee.alcpBonif, 2) }));
    recalculer(nouvelles, degreMin, degreMax, gestionFeux, false);
  }

  async function demander(confirme: boolean) {
    setQuestion(null);
    try {
      const resultat = await portApports.appliquerBonification(demandeBonification(lignes), confirme);
      if (resultat.statut === 'confirmation_requise') {
        // [COM-R43] « Non » : rien n'est fait, la page reste.
        setQuestion({ texte: resultat.question, onOui: () => void demander(true) });
        return;
      }
      if (resultat.statut === 'verrou') {
        // [COM-R44] « Oui » : réessayer (même demande) ; « Non » : abandon.
        const [titre, ...suite] = resultat.question.split('\n');
        setQuestion({ texte: titre, detail: suite.join(' '), onOui: () => void demander(confirme) });
        return;
      }
      // RAD_VALIDE : bonifications appliquées, puis fermeture de la page.
      setTon('succes');
      setMessage('Enregistré.');
      fermer(true);
    } catch (cause) {
      // [COM-R42] « Aucune bonification à appliquer » et toute autre erreur de l'API, tels quels.
      setTon('erreur');
      setMessage(texteErreur(cause));
    }
  }

  function valider() {
    setMessage('');
    // À reprendre : DefinirChampsAGriserSurRouge(Valider) grise le bouton sur feu rouge (GererEtatsChampsSelonCouleur,
    // code absent des documents) : le bouton reste actif, les règles [COM-R42] à [COM-R44] sont portées par le serveur.
    void demander(false);
  }

  function fermerAction() {
    // RAD_FERME : si des bonifications ont été saisies, question ; « Non » reprend la saisie.
    if (aDesBonifAAppliquer(lignes)) {
      setQuestion({
        texte: 'Des bonifications ont été saisies',
        detail: 'Voulez vous vraiment quitter et annuler ces saisies?',
        onOui: () => {
          setQuestion(null);
          fermer(false);
        },
      });
      return;
    }
    fermer(false);
  }

  function detailDesMessages(event: MouseEvent<HTMLAnchorElement>) {
    // maGestionFeux:AfficheDetail ouvre le détail des messages avec l'objet des feux, puis Gerer_Allumage_Feux
    // (feux recalculés au rendu d'après l'objet rendu). Déduction : sans validation/annulation, titre de la page.
    event.preventDefault();
    ouvrir('detail-des-messages', { gestionFeux, bValiderAnnule: false, sTitreFenetre: TITRE }, (retour) => {
      if (typeof retour === 'object' && retour !== null && 'gestionFeux' in retour) {
        setGestionFeux(lireGestionFeux((retour as { gestionFeux: unknown }).gestionFeux));
      }
    });
  }

  function actualiser() {
    // Actualiser : Actualiser_Feux(vrai), les erreurs déverrouillées sont purgées.
    setMessage('');
    recalculer(lignes, degreMin, degreMax, gestionFeux, true);
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    // maGestionFeux:Debloquer_TousFeuxRouge() puis Gerer_Allumage_Feux() (feux recalculés au rendu).
    event.preventDefault();
    setGestionFeux((courante) => deverrouillerTous(courante));
  }

  // À reprendre : Grise_Degrise_Champ(Détail des messages, couleur = 1000) et Degrise_Grise_Champ(Déverrouiller les
  // erreurs bloquantes, Presence_Deverouillables) (Gerer_Allumage_Feux) : liens toujours actifs, même choix que les
  // pages du socle (DECISIONS.md, « Plus d'actions » toujours ouvert). Rouge clignotant : code de l'objet des feux absent.

  const feu = feuAllume(gestionFeux);
  const messagesFeux = gestionFeux.elements.map((element) => element.message.trim()).join(' ; ');
  const debut = page * TAILLE_PAGE;
  const visibles = lignes.slice(debut, debut + TAILLE_PAGE);

  return (
    <div data-page="appliquer-bonif-degre">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Liste des apports', route: 'liste-des-apports' },
          { libelle: TITRE },
        ]}
      />
      <EnTetePage
        titre={TITRE}
        sousTitre="Bonifier l'alcool pur des apports non analysés, apporteur par apporteur, entre un degré minimum et un degré maximum de contrôle."
      />
      <Pile>
        <Carte id="seuils" aria-labelledby="t-seuils">
          <CarteEnTete>
            <CarteTitre id="t-seuils">
              Seuils de contrôle
            </CarteTitre>
            <CarteSousTitre>
              Bornes de degré qui encadrent l'alcool pur bonifié
            </CarteSousTitre>
          </CarteEnTete>
          <Aide>
            Les champs marqués * sont obligatoires.
          </Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="bonif-min">
                Degré minimum
              </Libelle>
              <Saisie
                id="bonif-min"
                inputMode="decimal"
                aria-required="true"
                aria-describedby="bonif-min-aide"
                value={degreMin}
                onChange={(event) => setDegreMin(event.target.value)}
                onBlur={sortieDegre}
              />
              <Aide id="bonif-min-aide">
                En % vol., deux décimales.
              </Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="bonif-max">
                Degré maximum
              </Libelle>
              <Saisie
                id="bonif-max"
                inputMode="decimal"
                aria-required="true"
                aria-describedby="bonif-max-aide"
                value={degreMax}
                onChange={(event) => setDegreMax(event.target.value)}
                onBlur={sortieDegre}
              />
              <Aide id="bonif-max-aide">
                En % vol., deux décimales.
              </Aide>
            </Champ>
          </GrilleFormulaire>
        </Carte>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">
              État des contrôles
            </CarteTitre>
            <CarteSousTitre>
              Feux des règles métier de la bonification
            </CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {/* Gerer_Allumage_Feux : un seul feu allumé, d'après Donne_CouleurAAfficher (0 et 1000 vert, 1 orange, 2 et -2 rouge). */}
            {feu === 'rouge' ? (
              <Badge ton="danger">
                <Point />
                Erreur bloquante
              </Badge>
            ) : (
              <Badge>
                Pas d'erreur bloquante
              </Badge>
            )}
            {feu === 'orange' ? (
              <Badge ton="alerte">
                <Point />
                Alerte à vérifier
              </Badge>
            ) : (
              <Badge>
                Pas d'alerte
              </Badge>
            )}
            {feu === 'vert' ? (
              <Badge ton="succes">
                <Point />
                Conforme
              </Badge>
            ) : (
              <Badge>
                Pas encore conforme
              </Badge>
            )}
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/appliquer-bonif-degre" aria-describedby="t-controles" onClick={detailDesMessages}>
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            {/* « Plus d'actions » reste ouvert (DECISIONS.md, décisions du socle sur ce menu) : l'action de l'origine,
                bouton direct de la barre des feux, reste joignable sans ouvrir le menu. */}
            <details className="menu" open>
              <summary className="btn btn--ghost btn--small" onClick={(event) => event.preventDefault()}>
                Plus d'actions
              </summary>
              <div className="menu__list">
                <a className="btn" href="#/appliquer-bonif-degre" aria-describedby="t-controles" onClick={deverrouillerLesErreursBloquantes}>
                  <Icone nom="lock" />
                  Déverrouiller les erreurs bloquantes
                </a>
              </div>
            </details>
          </Ligne>
          {/* Messages des feux allumés (Ajouter_Element), à la place de l'avis fictif de la maquette. */}
          <Message texte={messagesFeux} ton="avertissement" />
          <MessagesEcran titre="Messages des contrôles de la bonification" messages={MESSAGES_CONTROLES} />
          <MessagesEcran titre="Messages des paramètres à l'ouverture" messages={MESSAGES_PARAMETRES} />
        </Carte>
        <Carte id="apporteurs" aria-labelledby="t-apporteurs">
          <CarteEnTete>
            <CarteTitre id="t-apporteurs">
              Apporteurs à bonifier
            </CarteTitre>
            <Badge>
              {formatNombre(lignes.length)}
              {' apporteurs'}
            </Badge>
          </CarteEnTete>
          <Aide>
            {/* Aide de la maquette, complétée par l'Alc. P. des apports analysés (calcul des seuils retenu par l'équipe). */}
            Saisir l'alcool pur bonifié de chaque apporteur ; le degré bonifié se recalcule. Les seuils minimum et maximum
            sont l'alcool pur des apports analysés, plus celui obtenu en appliquant le degré minimum et le degré maximum aux
            apports non analysés.
          </Aide>
          <ZoneTableau>
            <Tableau>
              <caption>
                Apports à bonifier, par apporteur
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>Apporteur</span>
                    <br />
                    <small>
                      <span>Code</span>
                      {' · '}
                      <span>identifiant</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Nb. apports</span>
                    <br />
                    <small>Nb non analysés</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Alc. P.</span>
                    <br />
                    <small>D° moyen</small>
                  </th>
                  <th scope="col" className="table__num">
                    Alc. P. non analysé
                  </th>
                  <th scope="col" className="table__num">
                    Seuils de contrôle
                    <br />
                    <small>
                      <span>Minimum</span>
                      {' · '}
                      <span>Maximum</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Alc. P. bonifié</span>
                    <br />
                    <small>D° bonifié</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((ligne, rang) => (
                  <LigneApporteurBonif
                    key={ligne.idApporteur}
                    ligne={ligne}
                    etat={etats[debut + rang] ?? 'normale'}
                    selectionnee={selection === ligne.idApporteur}
                    bonifSaisissable={bonifSaisissable}
                    saisie={saisies[ligne.idApporteur] ?? ''}
                    onSelection={() => setSelection(ligne.idApporteur)}
                    onSaisie={(texte) => setSaisies((courantes) => ({ ...courantes, [ligne.idApporteur]: texte }))}
                    onSortie={() => sortieBonif(ligne)}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {lignes.length > TAILLE_PAGE && (
            <Pagination
              debut={debut + 1}
              fin={debut + visibles.length}
              total={lignes.length}
              onPrecedent={() => setPage((courante) => Math.max(0, courante - 1))}
              onSuivant={() => setPage((courante) => courante + 1)}
            />
          )}
        </Carte>
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" aria-describedby="t-apporteurs" onClick={valider}>
          <Icone nom="check" />
          Valider les bonifications
        </Bouton>
        <Bouton onClick={fermerAction}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <Message texte={message} ton={ton} />
      {question && <QuestionOuiNon question={question.texte} detail={question.detail} onOui={question.onOui} onNon={() => setQuestion(null)} />}
    </div>
  );
}
