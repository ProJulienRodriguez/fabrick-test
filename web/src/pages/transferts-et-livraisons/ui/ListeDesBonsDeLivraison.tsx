// Écran construit sur sa maquette (docs/maquettes/table_bon_livraison.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { bonLivraisonGateway, type BonLivraison } from '../../../entities/bon-livraison';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { transporteursGateway, type Transporteurs } from '../../../entities/transporteurs';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import {
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  CelluleTitre,
  Espace,
  FilAriane,
  Icone,
  MenuDeroulant,
  Montant,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, Pagination, QuestionOuiNon, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { lireNombre } from '../model/nombre';
import './liste-des-transferts-d-apports.css';

/**
 * Écran d'origine Liste des bons de livraison, lot L1 — Transferts et livraisons (modèle de liste mère).
 *
 * Données : `GET /bon_livraison` ; les colonnes jointes de la requête d'origine (libellé du site, code et raison
 * sociale de l'apporteur, libellé du produit, raison sociale du transporteur) sont lues par les ressources de
 * référence (CONTRAT-LOT.md, « Listes ») ; la « Somme » est le nombre de bons, calculé par l'écran.
 *
 * Contrôle avant modification (BDD.Controle_Avant_Modifications) : pour les bons de livraison, il ne porte aucune
 * règle (seules les tables des mouvements de parts, des transferts d'apports et des préfactures en ont) ; il ne
 * bloque donc ni la création, ni la modification, ni la suppression.
 * - [TRA-R17] création : le contrôle ne refuse jamais, la fiche s'ouvre.
 * - [COM-R1], [COM-R2] : règles des transferts d'apports seulement (`sTable = APPORT_TRANSFERT..Nom`), sans
 *   effet sur cette liste.
 * - [COM-R6] : demande de mot de passe des préfactures seulement, sans effet sur cette liste.
 *
 * À reprendre :
 * - Filtre de la requête sur le site par défaut (`nIDSITES_DISTILLERIES_Defaut`, RAD_AFFICHE) : variable dont
 *   l'origine n'est pas dans l'espace ; seul le filtre de campagne (campagne en cours de la société) est appliqué.
 * - [COM-R3], [COM-R4], [COM-R5], [COM-R7] et les contrôles de valeur de paramètre à l'ouverture : procédures du
 *   socle (paramètres, DEC-13, DEC-28), aucune opération au contrat.
 * - [COM-R9], [COM-R10] blocage de l'enregistrement du poste avant suppression (Bloque_Enregistrement) : sans
 *   équivalent web, la concurrence relève du serveur (DEC-26).
 * - Volet « Sélections » (Table_Select) : absent de la maquette ; « Garder » restreint la liste aux lignes choisies
 *   jusqu'à « Tout Voir ».
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 *
 * Sélection multiple de la table d'origine : clic (une ligne), Ctrl+clic (ajoute ou retire une ligne), Ctrl+A
 * (toutes les lignes affichées) ; double-clic : « Consulter ».
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

type ModeFiche = 'Modif' | 'Visu';

/** Une ligne de la liste : le bon et les libellés joints (Req_Table_BON_LIVRAISON). */
interface LigneBon {
  id: number;
  bon: BonLivraison;
  site: string;
  codeApporteur: string;
  raisonSociale: string;
  produit: string;
  transporteur: string;
}

interface References {
  apporteurs: Apporteurs[];
  produits: Produits[];
  sites: SitesDistilleries[];
  transporteurs: Transporteurs[];
}

const FICHE = 'liste-des-bons-de-livraison-fiche';
const LIGNES_PAR_PAGE = 50;
const SEUIL_LIGNES_NOMBREUSES = 1000;
const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
const REFERENCES_VIDES: References = { apporteurs: [], produits: [], sites: [], transporteurs: [] };

/** Messages d'origine de la liste (docs/specs/table_bon_livraison.md, Modele_Table_Mere). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Erreur', texte: 'La suppression a été refusé.', contexte: 'Supprimer (Suppr) · refus de la base, avec le détail technique' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · même cas' },
  {
    nature: 'Contrôle',
    texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide",
    contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre inconnu',
  },
  {
    nature: 'Contrôle',
    texte: 'Famille : [famille] · Clé : [clé] · Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractéres',
    contexte: 'Ouverture · valeur de paramètre trop longue',
  },
  {
    nature: 'Contrôle',
    texte: 'Le paramètre [titre] doit être un booléen (0,1) · doit être numérique · doit être une date',
    contexte: 'Ouverture · valeur relue d’un type inattendu',
  },
  {
    nature: 'Contrôle',
    texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre] · a comme borne minimum : [borne] · a comme borne maximum : [borne]',
    contexte: 'Ouverture · valeur relue hors des limites définies',
  },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function construireLigne(bon: BonLivraison, refs: References): LigneBon {
  const apporteur = refs.apporteurs.find((a) => a.IDAPPORTEURS !== undefined && a.IDAPPORTEURS === bon.IDAPPORTEURS);
  return {
    id: bon.IDBON_LIVRAISON ?? 0,
    bon,
    site: texte(refs.sites.find((s) => s.IDSITES_DISTILLERIES !== undefined && s.IDSITES_DISTILLERIES === bon.IDSITES_DISTILLERIES)?.LIBELLE),
    codeApporteur: texte(apporteur?.CODE_APPORTEUR),
    raisonSociale: texte(apporteur?.RAISON_SOCIALE),
    produit: texte(refs.produits.find((p) => p.IDPRODUITS !== undefined && p.IDPRODUITS === bon.IDPRODUITS)?.LIBELLE),
    transporteur: texte(refs.transporteurs.find((t) => t.IDTRANSPORTEURS !== undefined && t.IDTRANSPORTEURS === bon.IDTRANSPORTEURS)?.RAISON_SOCIALE),
  };
}

/** Tri de la maquette : numéro d'enveloppe décroissant, puis identifiant décroissant. */
function parEnveloppeDecroissante(a: LigneBon, b: LigneBon): number {
  const ecart = (b.bon.NUM_ENVELOPPE ?? 0) - (a.bon.NUM_ENVELOPPE ?? 0);
  return ecart === 0 ? b.id - a.id : ecart;
}

/** Recherche de la barre d'outils : n° d'enveloppe, code ou raison sociale de l'apporteur. */
function correspond(ligne: LigneBon, recherche: string): boolean {
  const cherche = recherche.trim().toLowerCase();
  if (cherche === '') return true;
  return [texte(ligne.bon.NUM_ENVELOPPE), ligne.codeApporteur, ligne.raisonSociale].some((valeur) => valeur.toLowerCase().includes(cherche));
}

/** Initiales de l'apporteur pour l'avatar de la maquette (deux premiers mots de la raison sociale). */
function initiales(raisonSociale: string): string {
  return raisonSociale
    .split(/\s+/)
    .filter((mot) => mot !== '')
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

function nombreDeBons(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'bons de livraison' : 'bon de livraison'}`;
}

function nombreAffiches(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'bons affichés' : 'bon affiché'}`;
}

interface PropsLigne {
  ligne: LigneBon;
  choisie: boolean;
  onChoisir: (ligne: LigneBon, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneBon) => void;
}

/** Une ligne du tableau : clic pour la choisir (Ctrl+clic pour l'ajouter ou la retirer), double-clic pour la consulter. */
function LigneBonLivraison({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const b = ligne.bon;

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
        <strong>{texte(b.NUM_ENVELOPPE)}</strong>
        <br />
        <small className="muted">{formatDate(b.DATE_ENVELOPPE)}</small>
      </td>
      <td>
        <CelluleTitre>
          <Avatar aria-hidden="true">{initiales(ligne.raisonSociale)}</Avatar>
          <span>
            <strong>
              <span>{ligne.codeApporteur}</span> · <span>{ligne.raisonSociale}</span>
            </strong>
          </span>
        </CelluleTitre>
      </td>
      <td>{ligne.produit}</td>
      <td className="table__num">{formatNombre(lireNombre(b.QUANTITE))}</td>
      <td>{ligne.site}</td>
      <td>
        <span>{texte(b.VILLE)}</span>
        <br />
        <small className="muted">{texte(b.CODEPOSTAL)}</small>
      </td>
      <td>{ligne.transporteur}</td>
      <td className="table__num muted">{texte(b.IDBON_LIVRAISON)}</td>
    </tr>
  );
}

export default function ListeDesBonsDeLivraison() {
  const bonsPort = useGateway(bonLivraisonGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const produitsPort = useGateway(produitsGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const societePort = useGateway(societeGateway);

  const [bons, setBons] = useState<BonLivraison[]>([]);
  /** Première lecture de la liste terminée (RAD_AFFICHE) : la page s'affiche avec ses lignes, pas vide puis remplie. */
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
  const [questionSuppression, setQuestionSuppression] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<QuestionLongue | null>(null);
  const dialogues = useDialogues();
  const fiche = dialogues.find((ouvert) => ouvert.route === FICHE);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  /** RAD_AFFICHE : requête de la liste sur la campagne en cours (`Variables.nCampagneEnCours`, lue dans la société). */
  async function charger() {
    try {
      const [lus, societes] = await Promise.all([bonsPort.list(), societePort.list()]);
      setBons(lus);
      setCampagne(societes[0]?.CampagneEnCours);
    } catch (cause) {
      afficherErreur(cause);
    }
    setLue(true);
  }

  useEffect(() => {
    void charger();
    Promise.all([apporteursPort.list(), produitsPort.list(), sitesPort.list(), transporteursPort.list()])
      .then(([apporteurs, produits, sites, transporteurs]) => setRefs({ apporteurs, produits, sites, transporteurs }))
      .catch(afficherErreur);
  }, []);

  const deLaCampagne = bons.filter((b) => campagne === undefined || campagne <= 0 || b.CAMPAGNE === campagne);
  const lignes = deLaCampagne.map((b) => construireLigne(b, refs)).sort(parEnveloppeDecroissante);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspond(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));

  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneBon, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([ligne.id]);
      const suivant = new Set(courant);
      if (suivant.has(ligne.id)) suivant.delete(ligne.id);
      else suivant.add(ligne.id);
      return suivant;
    });
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une
   * fiche déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: string, ids: number[]) {
    if (fiche !== undefined) return;
    ouvrir(FICHE, { mode, ids: ids.map(String).join('|') }, (resultat) => {
      // La fiche rend `true` après un enregistrement réussi (OK) : « Enregistré. » reste affiché sous la liste.
      if (resultat === true) afficher('Enregistré.', 'succes');
      void charger();
    });
  }

  /**
   * Ouvre_Fiche("Modif" / "Visu").
   * Règle d'origine : [TRA-R18] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R19] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Passer » ouvre la
   * fiche, « Ne pas passer » arrête (`RETOUR`).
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

  /** Ouvre_Fiche("Création") : [TRA-R17] le contrôle avant création ne refuse jamais un bon de livraison. */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAvis(null);
    afficherFiche('Création', []);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Modif', 'Modifier (Ctrl+M)', selection.map((l) => l.id));
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Visu', 'Consulter', selection.map((l) => l.id));
  }

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre). */
  function consulterLaLigne(ligne: LigneBon) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /**
   * Suppression par le port, ligne à ligne ; au premier refus, « La suppression a été refusé. » avec le détail
   * technique (message de l'API tel quel), et arrêt (`sortir`) ; la liste est relue.
   */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await bonsPort.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setChoisies(new Set());
    await charger();
    if (refus === null) afficher('Enregistré.', 'succes');
    else afficher(`La suppression a été refusé. Détail technique du refus : ${messageErreur(refus)}`, 'erreur');
  }

  /**
   * Supprimer : liste vide, rien (EstVide) ; sans ligne choisie, message ; sinon confirmation, puis suppression.
   * Règle d'origine : [TRA-R20] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R21] le contrôle avant suppression refuse → la saisie reprend ; pour les bons de
   * livraison il ne refuse jamais (aucun contrôle à l'origine, CONTRAT-LOT.md).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (selection.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    setQuestionSuppression(selection.map((l) => l.id));
  }

  /** Imprimer (`FAAExécute(faaImprimeEtatSurTable)`) : impression de la liste affichée, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Garder : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles jusqu'à « Tout Voir ». */
  function garder() {
    if (selection.length === 0) return;
    setGardees(new Set(selection.map((l) => l.id)));
    setPage(0);
  }

  /** ToutVoir : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /**
   * BtnOK : rend les identifiants choisis (`Genere_Filtre(Vrai)`, séparés par « | ») à l'appelant. Visible
   * seulement en ouverture modale (`bOuvertureModale`) : la page ne l'est jamais (DEC-30).
   */
  function selectionner() {
    if (selection.length === 0) return;
    fermer(selection.map((l) => String(l.id)).join('|'));
  }

  /** Fermer (`ferme(MaFenêtre)`) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (fiche !== undefined) fermer();
    fermer();
  }

  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;
  const legende = campagne !== undefined && campagne > 0 ? `Bons de livraison de la campagne ${campagne}` : 'Bons de livraison';

  if (!lue) return <p className="muted">Chargement des bons de livraison…</p>;

  return (
    <div data-page="liste-des-bons-de-livraison">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des bons de livraison</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des bons de livraison</h1>
          <p className="page-subtitle">Bons de livraison remis aux apporteurs, par enveloppe, avec le produit, la quantité, le site et la commune de dépôt.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Bons de livraison</CarteTitre>
          <Badge>{nombreAffiches(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher un bon de livraison">
          <Saisie
            className="search"
            type="search"
            id="bl-recherche"
            aria-label="Rechercher par n° d'enveloppe ou apporteur"
            placeholder="N° d'enveloppe ou apporteur"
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
        {/* Actions alignées en haut de leur ligne : la liste dépliée du menu occupe la hauteur réservée sous lui. */}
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
                  <span>Numéro enveloppe</span>
                  <br />
                  <small>Date enveloppe</small>
                </th>
                <th scope="col">
                  <span>Code apporteur</span> · <span>Raison sociale</span>
                </th>
                <th scope="col">Produit</th>
                <th scope="col" className="table__num">
                  Quantité
                </th>
                <th scope="col">Site</th>
                <th scope="col">
                  <span>Ville du dépôt</span>
                  <br />
                  <small>Commune du dépôt</small>
                </th>
                <th scope="col">Transporteur</th>
                <th scope="col" className="table__num">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((ligne) => (
                <LigneBonLivraison
                  key={ligne.id}
                  ligne={ligne}
                  choisie={choisies.has(ligne.id)}
                  onChoisir={choisir}
                  onToutChoisir={toutChoisir}
                  onConsulter={consulterLaLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun bon de livraison à afficher.</Vide>}
        <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{nombreDeBons(affichees.length)}</Montant>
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
      {questionSuppression && (
        <QuestionOuiNon
          question={QUESTION_SUPPRESSION}
          danger
          onOui={() => void supprimerLignes(questionSuppression)}
          onNon={() => setQuestionSuppression(null)}
        />
      )}
    </div>
  );
}
