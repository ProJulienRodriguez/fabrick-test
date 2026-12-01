// Écran construit sur sa maquette (docs/maquettes/table_apport_transfert.html) : mêmes blocs et classes, branché.
import { Fragment, useEffect, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { apportTransfertGateway, type ApportTransfert } from '../../../entities/apport-transfert';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { transporteursGateway, type Transporteurs } from '../../../entities/transporteurs';
import { vitiRecettesDouanesGateway, type VitiRecettesDouanes } from '../../../entities/viti-recettes-douanes';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { DialogueCourant, fermer, navigate, ouvrir, useDialogues } from '../../../shared/router';
import FicheTransfertDApports from './FicheTransfertDApports';
import './liste-des-transferts-d-apports.css';
import { TYPES_PRODUIT } from '../model/contrat';
import { lireNombre } from '../model/nombre';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  Espace,
  FilAriane,
  Icone,
  MenuDeroulant,
  Montant,
  Point,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, Pagination, QuestionOuiNon, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';

/**
 * Écran d'origine Liste des transferts d'apports, lot L1 — Transferts et livraisons (modèle de liste mère).
 *
 * Données : `GET /apport_transfert` ; les colonnes jointes de la requête d'origine (libellés du type d'apport,
 * des sites, du produit, du transporteur et de la recette des douanes) sont lues par les ressources de
 * référence (CONTRAT-LOT.md, « Listes ») ; la « Somme » est le nombre de transferts, calculé par l'écran.
 *
 * À reprendre :
 * - Filtre de la requête sur le site par défaut (`nIDSITES_DISTILLERIES_Defaut`, RAD_AFFICHE) : variable dont
 *   l'origine n'est pas dans l'espace ; seul le filtre de campagne (campagne en cours de la société) est appliqué.
 * - Contrôles des paramètres d'affichage à l'ouverture ([COM-R3], [COM-R4], [COM-R5], [COM-R7] et les contrôles
 *   de valeur de paramètre) : procédures du socle (paramètres d'affichage, DEC-28), aucune opération au contrat.
 * - Volet « Sélections » (Table_Select) : absent de la maquette ; « Garder » restreint la liste aux lignes choisies
 *   jusqu'à « Tout Voir » (les deux étapes de l'origine se font sur la liste).
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 *
 * Ouverture de la fiche (`MDIOuvre_OU_Active`) : la fiche s'ouvre au-dessus de la liste, qui reste affichée
 * derrière elle comme la fenêtre fille d'origine ; elle est ouverte par `ouvrir` (mode et identifiants choisis en
 * valeurs, `Genere_Filtre(Vrai)`) et affichée par la liste, sa route n'étant pas une route de dialogue du cadre.
 * Une fiche déjà ouverte est réactivée, pas rouverte (« OU_Active ») ; à sa fermeture, la liste est relue
 * (`Set_Refresh_Sur_Focus`).
 * Sélection multiple de la table d'origine : clic (une ligne), Ctrl+clic (ajoute ou retire une ligne),
 * Ctrl+A (toutes les lignes de la liste, toutes pages confondues).
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

interface Question {
  texte: string;
  danger: boolean;
  onOui: () => void;
}

/** Question d'origine [TRA-R24] (« Passer » / « Ne pas passer »), posée avant d'ouvrir beaucoup de fiches. */
interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

type ModeFiche = 'Modif' | 'Visu';

/** Une ligne de la liste : le transfert et les libellés joints (REQ_Table_APPORT_TRANSFERT). */
interface LigneTransfert {
  id: number;
  transfert: ApportTransfert;
  typeApport: string;
  siteOrigine: string;
  siteDestination: string;
  produit: string;
  typeProduit: string;
  transporteur: string;
  recette: string;
}

interface References {
  types: ApportType[];
  sites: SitesDistilleries[];
  produits: Produits[];
  transporteurs: Transporteurs[];
  recettes: VitiRecettesDouanes[];
}

const PAGE = 'liste-des-transferts-d-apports';
const FICHE = 'fiche-transfert-d-apports';
const LIGNES_PAR_PAGE = 50;
const SEUIL_LIGNES_NOMBREUSES = 1000;
const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
const REFERENCES_VIDES: References = { types: [], sites: [], produits: [], transporteurs: [], recettes: [] };

/** Messages d'origine de la liste (docs/specs/table_apport_transfert.md). */
const MESSAGES: MessageDocumente[] = [
  {
    nature: 'Erreur',
    texte: "Transfert N° [n°] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement)",
    contexte: 'Supprimer (Suppr) · transfert avec relogement automatique en production, opération de sortie pas encore créée',
  },
  {
    nature: 'Erreur',
    texte: "Transfert N° [n°] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé)",
    contexte: "Supprimer (Suppr) · opération de relogement d'un mois dont la DRM est déposée",
  },
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Question', texte: 'Confirmez vous la suppression des lignes sélectionnées ?', contexte: 'Supprimer (Suppr)' },
  { nature: 'Erreur', texte: 'Accès protégé niveau [niveau] refusé.', contexte: 'Mise à jour rapide · mot de passe d’un niveau insuffisant' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · même cas' },
  {
    nature: 'Contrôle',
    texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide",
    contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre inconnu',
  },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function libelleDe<T>(liste: T[], cle: keyof T, id: number | undefined, champ: keyof T): string {
  if (id === undefined) return '';
  return texte(liste.find((element) => element[cle] === id)?.[champ]);
}

function construireLigne(transfert: ApportTransfert, refs: References): LigneTransfert {
  const produit = refs.produits.find((p) => p.IDPRODUITS !== undefined && p.IDPRODUITS === transfert.IDPRODUITS);
  return {
    id: transfert.IDAPPORT_TRANSFERT ?? 0,
    transfert,
    typeApport: libelleDe(refs.types, 'IDAPPORT_TYPE', transfert.IDAPPORT_TYPE, 'LIBELLE'),
    siteOrigine: libelleDe(refs.sites, 'IDSITES_DISTILLERIES', transfert.IDSITES_DISTILLERIES_ORIGINE, 'LIBELLE'),
    siteDestination: libelleDe(refs.sites, 'IDSITES_DISTILLERIES', transfert.IDSITES_DISTILLERIES_DESTINATION, 'LIBELLE'),
    produit: texte(produit?.LIBELLE),
    // Libellé du type de produit (codes de DECISIONS.md, « Valeurs de PRODUITS.TypeMLV ») ; un code inconnu reste affiché tel quel.
    typeProduit: TYPES_PRODUIT.find((type) => type.code === texte(produit?.TypeMLV))?.libelle ?? texte(produit?.TypeMLV),
    transporteur: libelleDe(refs.transporteurs, 'IDTRANSPORTEURS', transfert.IDTRANSPORTEURS, 'RAISON_SOCIALE'),
    recette: libelleDe(refs.recettes, 'IDVITI_RECETTES_DOUANES', transfert.IDVITI_RECETTES_DOUANES, 'LIBELLE'),
  };
}

/** Tri de la maquette : numéro décroissant. */
function parNumeroDecroissant(a: LigneTransfert, b: LigneTransfert): number {
  return b.id - a.id;
}

/** Recherche de la barre d'outils : libellé, sites ou n° d'accompagnement. */
function correspond(ligne: LigneTransfert, recherche: string): boolean {
  const cherche = recherche.trim().toLowerCase();
  if (cherche === '') return true;
  return [texte(ligne.transfert.LIBELLE), ligne.siteOrigine, ligne.siteDestination, texte(ligne.transfert.NUM_DOC_ACCOMPAGNEMENT)].some((valeur) =>
    valeur.toLowerCase().includes(cherche),
  );
}

/** Décimal de l'API (nombre ou chaîne « 10.500000 ») avec son unité ; vide, sans unité seule, pour une valeur absente. */
function avecUnite(valeur: unknown, unite: string, decimales?: number): string {
  const lu = lireNombre(valeur);
  return lu === undefined ? '' : `${formatNombre(lu, decimales)} ${unite}`;
}

function ouTiret(valeur: string): string {
  return valeur === '' ? '—' : valeur;
}

/** Valeurs d'une cellule séparées par « · », les vides omises : pas de séparateur doublé ni en bord. */
function separees(valeurs: ReadonlyArray<string | undefined>): ReactNode {
  return valeurs
    .filter((valeur): valeur is string => valeur !== undefined && valeur.trim() !== '')
    .map((valeur, rang) => (
      <Fragment key={rang}>
        {rang > 0 && ' · '}
        <span>{valeur}</span>
      </Fragment>
    ));
}

function nombreDeTransferts(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'transferts' : 'transfert'}`;
}

function nombreAffiches(nombre: number): string {
  return `${nombreDeTransferts(nombre)} ${nombre > 1 ? 'affichés' : 'affiché'}`;
}

interface PropsLigne {
  ligne: LigneTransfert;
  choisie: boolean;
  onChoisir: (ligne: LigneTransfert, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneTransfert) => void;
  onModifier: (ligne: LigneTransfert, event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Une ligne du tableau : clic pour la choisir (Ctrl+clic pour l'ajouter ou la retirer), Ctrl+A pour choisir toute la
 * liste, double-clic pour la consulter.
 */
function LigneTableau({ ligne, choisie, onChoisir, onToutChoisir, onConsulter, onModifier }: Readonly<PropsLigne>) {
  const t = ligne.transfert;
  const idLibelle = `tr-${ligne.id}`;
  const recue = Boolean(t.FLAGFACTURETRANSPORTEUR);

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChoisir(ligne, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => onChoisir(ligne, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => onConsulter(ligne)}
      onKeyDown={auClavier}
    >
      <td>
        <strong>
          <span>{texte(t.IDAPPORT_TRANSFERT)}</span>
        </strong>{' '}
        · <span>{formatDate(t.DATE_MVT)}</span>
        <br />
        <small className="muted" id={idLibelle}>
          {texte(t.LIBELLE)}
        </small>
      </td>
      <td>
        <span>{ligne.typeApport}</span>
        <br />
        <small className="muted">
          {separees([ligne.produit, ligne.typeProduit])}
        </small>
      </td>
      <td>
        <span>{ligne.siteOrigine}</span>
        <br />
        <small className="muted">
          vers <span>{ligne.siteDestination}</span>
        </small>
      </td>
      <td>
        <span>{ligne.transporteur}</span>
        <br />
        <small className="muted">{formatDate(t.DATE_ARRIVEE)}</small>
      </td>
      <td className="table__num">{avecUnite(t.POIDSNET, 'kg')}</td>
      <td className="table__num">
        <span>{avecUnite(t.VOLUME, 'hl', 2)}</span>
        <br />
        <small className="muted">{avecUnite(t.DEGRE, '% vol.', 2)}</small>
      </td>
      <td className="table__num">
        <strong>{avecUnite(t.ALCP, 'hl AP', 2)}</strong>
      </td>
      <td>
        {/* Numéro d'accompagnement sur une seule ligne : la colonne s'élargit à sa mesure au lieu de le couper. */}
        <span style={{ whiteSpace: 'nowrap' }}>{texte(t.NUM_DOC_ACCOMPAGNEMENT)}</span>
        <br />
        <small className="muted">
          {separees([texte(t.NUM_TIMBRE), texte(t.NUM_TICKET), ligne.recette])}
        </small>
      </td>
      <td>
        {recue ? (
          <Badge ton="succes">
            <Point />
            Reçue
          </Badge>
        ) : (
          <Badge>Pas encore reçue</Badge>
        )}
        <br />
        <small className="muted">
          <span>{ouTiret(texte(t.NUMFACTURETRANSPORTEUR))}</span> · <span>{ouTiret(formatDate(t.DATEFACTURETRANSPORTEUR))}</span>
        </small>
      </td>
      <td className="table__actions">
        <a className="btn btn--ghost btn--small" href={`#/${FICHE}`} aria-describedby={idLibelle} onClick={(event) => onModifier(ligne, event)}>
          <Icone nom="edit" />
          Modifier
        </a>
      </td>
    </tr>
  );
}

export default function ListeDesTransfertsDApports() {
  const transfertsPort = useGateway(apportTransfertGateway);
  const typesPort = useGateway(apportTypeGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const produitsPort = useGateway(produitsGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const recettesPort = useGateway(vitiRecettesDouanesGateway);
  const societePort = useGateway(societeGateway);

  const [transferts, setTransferts] = useState<ApportTransfert[]>([]);
  /**
   * Première lecture de la liste terminée (réussie ou non). La page (`data-page`) n'est montrée qu'ensuite, comme la
   * table d'origine remplie à l'ouverture (RAD_AFFICHE) : une ligne cliquée est une ligne du transfert lu, jamais
   * une liste encore vide (constaté : en recette parallèle, le clic tombait avant la réponse, « Modifier (Ctrl+M) »
   * affichait alors [TRA-R23] au lieu d'ouvrir la fiche).
   */
  const [lue, setLue] = useState(false);
  const [refs, setRefs] = useState<References>(REFERENCES_VIDES);
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  const [choisies, setChoisies] = useState<ReadonlySet<number>>(new Set());
  /** Lignes gardées (« Garder ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<ReadonlySet<number> | null>(null);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(0);
  const [avis, setAvis] = useState<Avis | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [questionLongue, setQuestionLongue] = useState<QuestionLongue | null>(null);
  const dialogues = useDialogues();
  const fiche = dialogues.find((ouvert) => ouvert.route === FICHE);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  /**
   * Origine (RAD_AFFICHE) : requête de la liste sur la campagne en cours (`Variables.nCampagneEnCours`, lue
   * dans la société, comme le contrat pour la campagne en cours).
   */
  async function charger() {
    try {
      const [lus, societes] = await Promise.all([transfertsPort.list(), societePort.list()]);
      setTransferts(lus);
      setCampagne(societes[0]?.CampagneEnCours);
    } catch (cause) {
      afficherErreur(cause);
    } finally {
      setLue(true);
    }
  }

  useEffect(() => {
    void charger();
    Promise.all([typesPort.list(), sitesPort.list(), produitsPort.list(), transporteursPort.list(), recettesPort.list()])
      .then(([types, sites, produits, transporteurs, recettes]) => setRefs({ types, sites, produits, transporteurs, recettes }))
      .catch(afficherErreur);
  }, []);

  const deLaCampagne = transferts.filter((t) => campagne === undefined || campagne <= 0 || t.CAMPAGNE === campagne);
  const lignes = [...deLaCampagne.map((t) => construireLigne(t, refs))].sort(parNumeroDecroissant);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspond(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));

  /** Ctrl+A : toutes les lignes affichées (toutes pages) sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneTransfert, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([ligne.id]);
      const suivant = new Set(courant);
      if (suivant.has(ligne.id)) suivant.delete(ligne.id);
      else suivant.add(ligne.id);
      return suivant;
    });
  }

  /**
   * Origine (`Mise à jour rapide` › Clic) : autorisation de niveau 3 « Mise à jour rapide des transferts d'apport »,
   * puis l'écran de mise à jour rapide sur la table des transferts, et la liste est rafraîchie.
   * Règle d'origine : [COM-R6] mot de passe d'un niveau insuffisant → « Accès protégé niveau [nNiveauDemande] refusé. »
   * À reprendre : [COM-R6] demande d'autorisation (Gestion_Niveau_Securite.Demande_Autorisation) : aucune opération
   * d'autorisation de niveau au contrat (sources du composant de sécurité absentes, DEC-11).
   * Règle d'origine : [COM-R39] / [COM-R40] l'écran de mise à jour ne s'ouvre que pour une table déclarée
   * (`Fonctions_Internes.tTabMaj_Table`) : contrôle de la page de mise à jour rapide.
   * À reprendre : la page de mise à jour rapide ne reçoit ni la table, ni les lignes, ni le rafraîchissement au retour
   * (page, pas un dialogue).
   */
  function miseAJourRapide(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    navigate('mise-a-jour-rapide');
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une
   * fiche déjà ouverte est gardée (réactivée) ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: string, ids: number[]) {
    if (fiche !== undefined) return;
    ouvrir(FICHE, { mode, ids: ids.map(String).join('|') }, () => void charger());
  }

  /**
   * Origine (`Ouvre_Fiche("Modif" / "Visu")`) : sans ligne choisie, message ; à partir de 1 000 lignes, question.
   * Règle d'origine : [TRA-R23] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R24] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Passer » ouvre la
   * fiche, « Ne pas passer » arrête (`RETOUR`).
   * En modification, `BDD.Controle_Avant_Modifications(…, 2)` ne porte aucune règle pour les transferts ([COM-R1] et
   * [COM-R2] ne visent que la suppression) : la fiche s'ouvre dans le mode demandé.
   * À reprendre : la fiche lue par son adresse s'ouvre en création ; elle reçoit le mode et les identifiants choisis
   * (valeurs du dialogue) mais ne les lit pas encore (page de sa propre US).
   */
  function ouvrirFiche(mode: ModeFiche, action: string, ids: number[]) {
    const nombre = ids.length;
    if (nombre === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    if (nombre >= SEUIL_LIGNES_NOMBREUSES) {
      setQuestionLongue({
        action,
        texte: `Vous avez demandé à passer en modification sur ${formatNombre(nombre)} fiche(s). Cette opération peut être relativement longue.`,
        onPasser: () => afficherFiche(mode, ids),
      });
      return;
    }
    afficherFiche(mode, ids);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Modif', 'Modifier (Ctrl+M)', selection.map((l) => l.id));
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Visu', 'Consulter', selection.map((l) => l.id));
  }

  /** Lien « Modifier » d'une ligne : la ligne est choisie, puis la fiche s'ouvre en modification. */
  function modifierLaLigne(ligne: LigneTransfert, event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Modif', 'Modifier (Ctrl+M)', [ligne.id]);
  }

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre). */
  function consulterLaLigne(ligne: LigneTransfert) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /**
   * Origine (`Ouvre_Fiche("Création")`) : la fiche s'ouvre en création au-dessus de la liste, qui reste affichée.
   * Règle d'origine : [TRA-R22] `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` faux → la saisie reprend ; pour
   * les transferts, ce contrôle ne porte de règle qu'en suppression ([COM-R1], [COM-R2] : `nAction DANS 3`), il
   * n'interrompt donc jamais la création.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAvis(null);
    afficherFiche('Création', []);
  }

  /** Suppression par le port, ligne à ligne ; au premier refus, le message de l'API et arrêt (`sortir`). */
  async function supprimerLignes(ids: number[]) {
    setQuestion(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await transfertsPort.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setChoisies(new Set());
    await charger();
    if (refus === null) afficher('Enregistré.', 'succes');
    else afficherErreur(refus);
  }

  /**
   * Origine (`Supprimer`) : liste vide, rien ; sans ligne choisie, message ; sinon confirmation, puis suppression
   * de chaque ligne et relecture de la liste.
   * Règle d'origine : [TRA-R25] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R26] `BDD.Controle_Avant_Modifications(…, 3)` faux → la suppression s'arrête : contrôle du
   * serveur sur `DELETE` ([COM-R1], [COM-R2], refus 400 affiché tel quel).
   * Règle d'origine : [COM-R1] transfert sans opération de sortie, relogement automatique → refus (serveur).
   * Règle d'origine : [COM-R2] opération de sortie sur un mois dont la DRM est déposée → refus (serveur).
   * À reprendre : [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement) : sans équivalent
   * web, la concurrence relève du serveur (DEC-26).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (selection.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    const ids = selection.map((l) => l.id);
    setAvis(null);
    setQuestion({ texte: 'Confirmez vous la suppression des lignes sélectionnées ?', danger: true, onOui: () => void supprimerLignes(ids) });
  }

  /** Origine (`Imprimer`, `FAAExécute(faaImprimeEtatSurTable)`) : impression de la liste affichée, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (`Garder`) : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles jusqu'à « Tout Voir ». */
  function garder() {
    if (selection.length === 0) return;
    setGardees(new Set(selection.map((l) => l.id)));
    setPage(0);
  }

  /** Origine (`ToutVoir`) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /**
   * Origine (`BtnOK`) : rend les identifiants choisis (`Genere_Filtre(Vrai)`, séparés par « | ») à l'appelant.
   * Le bouton n'est visible qu'en ouverture modale (`bOuvertureModale`) : la page ne l'est jamais (DEC-30).
   */
  function selectionner() {
    if (selection.length === 0) return;
    fermer(selection.map((l) => String(l.id)).join('|'));
  }

  /** Origine (`Fermer`, `ferme(MaFenêtre)`) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (fiche !== undefined) fermer();
    fermer();
  }

  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;
  const legende = campagne !== undefined && campagne > 0 ? `Transferts d'apports de la campagne ${campagne}` : "Transferts d'apports";

  if (!lue) {
    return (
      <p className="muted" role="status">
        Chargement des transferts d'apports…
      </p>
    );
  }

  return (
    <>
    {fiche && (
      <DialogueCourant.Provider value={fiche.valeurs}>
        <FicheTransfertDApports />
      </DialogueCourant.Provider>
    )}
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des transferts d'apports</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des transferts d'apports</h1>
          <p className="page-subtitle">Apports déplacés d'un site à un autre, avec leurs documents d'accompagnement et la facture du transporteur.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-transferts">
        <CarteEnTete>
          <Icone nom="transfer" grande />
          <CarteTitre id="t-transferts">Transferts d'apports</CarteTitre>
          <Badge>{nombreAffiches(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher un transfert">
          <Saisie
            className="search"
            type="search"
            aria-label="Rechercher un transfert par libellé, site ou n° d'accompagnement"
            placeholder="Libellé, site ou n° d'accompagnement"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
          />
          <Bouton
            variante="fantome"
            taille="petit"
            onClick={() => {
              setRecherche(saisieRecherche);
              setPage(0);
            }}
          >
            <Icone nom="search" />
            Rechercher
          </Bouton>
          <Espace />
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
        </BarreOutils>
        {/* Actions alignées en haut de leur ligne : la liste dépliée du menu occupe la hauteur réservée sous lui, sans
            recouvrir les liens voisins ; la barre passe à la ligne (flex-wrap du kit) sur un écran plus étroit. */}
        <BarreOutils style={{ alignItems: 'flex-start' }}>
          <a className="btn btn--small" href={`#/${FICHE}`} aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${FICHE}`} aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${FICHE}`} onClick={consulter}>
            <Icone nom="file" />
            Consulter
          </a>
          <a className="btn btn--ghost btn--small" href="#/mise-a-jour-rapide" onClick={miseAJourRapide}>
            <Icone nom="edit" />
            Mise à jour rapide
          </a>
          <Espace />
          {/* Menu de la maquette déplié à l'ouverture : ses entrées restent des boutons directs, comme à l'origine. */}
          {/* La liste dépliée reste dans le flux (liste-des-transferts-d-apports.css) : elle ne recouvre rien. */}
          <MenuDeroulant libelle="Plus d'actions" open className="module-menu">
            <Bouton aria-keyshortcuts="Control+P" onClick={imprimer}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+G" onClick={garder}>
              <Icone nom="filter" />
              Garder (Ctrl+G)
            </Bouton>
          </MenuDeroulant>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>{legende}</caption>
            <thead>
              <tr>
                <th scope="col" aria-sort="descending">
                  <span>N°</span> · <span>Date</span>
                  <br />
                  <small>Libellé</small>
                </th>
                <th scope="col">
                  <span>Type d'apport</span>
                  <br />
                  <small>
                    <span>Produit</span> · <span>Type produit</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Site d'origine</span>
                  <br />
                  <small>Site de destination</small>
                </th>
                <th scope="col">
                  <span>Transporteur</span>
                  <br />
                  <small>Date d'arrivée</small>
                </th>
                <th scope="col" className="table__num">
                  Poids net
                </th>
                <th scope="col" className="table__num">
                  <span>Volume</span>
                  <br />
                  <small>Degré</small>
                </th>
                <th scope="col" className="table__num">
                  Alcool pur
                </th>
                <th scope="col">
                  <span>N° d'accompagnement</span>
                  <br />
                  <small>
                    <span>Timbre</span> · <span>Ticket</span> · <span>Recette des douanes</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Facture transporteur</span>
                  <br />
                  <small>
                    <span>N°</span> · <span>Date</span>
                  </small>
                </th>
                <th scope="col" className="table__actions">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((ligne) => (
                <LigneTableau
                  key={ligne.id}
                  ligne={ligne}
                  choisie={choisies.has(ligne.id)}
                  onChoisir={choisir}
                  onToutChoisir={toutChoisir}
                  onConsulter={consulterLaLigne}
                  onModifier={modifierLaLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun transfert d'apports à afficher.</Vide>}
        <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      </Carte>
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{nombreDeTransferts(affichees.length)}</Montant>
        <Espace />
        <Bouton variante="principal" hidden onClick={selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionLongue && (
        <Dialogue
          titre={questionLongue.action}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionLongue(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestionLongue(null)}>
                Ne pas passer
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  setQuestionLongue(null);
                  questionLongue.onPasser();
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          <Message texte={questionLongue.texte} ton="avertissement" />
        </Dialogue>
      )}
      {question && (
        <QuestionOuiNon
          question={question.texte}
          danger={question.danger}
          onOui={() => {
            setQuestion(null);
            question.onOui();
          }}
          onNon={() => setQuestion(null)}
        />
      )}
    </div>
    </>
  );
}
