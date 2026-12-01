// Écran construit sur le modèle de liste mère du lot (ListeDesBonsDeLivraison.tsx) : aucune maquette Liste des contrats
// dans docs/maquettes ; colonnes de docs/specs/table_contrat.md (Saisies).
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { contratGateway, type Contrat } from '../../../entities/contrat';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { zoneViticoleGateway, type ZoneViticole } from '../../../entities/zone-viticole';
import { typevinGateway, type Typevin } from '../../../entities/typevin';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { courtiersGateway, type Courtiers } from '../../../entities/courtiers';
import { apportsGateway, type Apports } from '../../../entities/apports';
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
import {
  AUCUNE_SELECTION,
  QUESTION_SUPPRESSION,
  TYPES_PRODUIT,
  calculerMinMax,
  demandeConfirmationLignesNombreuses,
  questionLignesNombreuses,
  soldeEtPourcentage,
} from '../model/contrat';

/**
 * Écran d'origine Liste des contrats (Liste des contrats), lot L1 — Transferts et livraisons (modèle de liste mère).
 *
 * Données : `GET /contrat` (ressource du référentiel), filtrée sur la campagne en cours de la société (RAD_AFFICHE,
 * `ParamCAMPAGNE = Variables.nCampagneEnCours`). Les colonnes jointes de REQ_Table_Contrats (code et raison sociale de
 * l'apporteur, CVI, n° d'accise, courtier, libellés du type d'apport, de la zone et du type de vin) sont lues par les
 * ressources de référence ; le SQL de la requête n'est pas dans l'espace (déduction, comme les autres listes du lot).
 * Volume apports et alcool pur apporté : somme des apports non annulés du contrat (déduction, d'après
 * Fiche contrat.MAJ_OngletRecap). Solde et % de volume : événement 21 de la table (SOLDEVOL, POURCVOL).
 *
 * Contrôle avant modification (BDD.Controle_Avant_Modifications) : aucun cas pour CONTRAT (seules les tables des
 * mouvements de parts, des transferts d'apports et des préfactures en ont, procedures.md l. 125-210).
 * - [TRA-R27] création : le contrôle ne refuse jamais, la fiche s'ouvre.
 * - [TRA-R31] suppression : le contrôle ne refuse jamais ; la confirmation d'origine est posée.
 * - [COM-R1], [COM-R2] : règles des transferts d'apports seulement (`sTable = APPORT_TRANSFERT..Nom`), sans effet ici.
 * - [COM-R6] : demande de mot de passe des préfactures seulement, sans effet ici.
 *
 * À reprendre :
 * - Filtre sur le site par défaut (`nIDSITES_DISTILLERIES_Defaut`) : variable dont l'origine n'est pas dans l'espace.
 * - Colonnes Volume enrichi par type de produit (ALCPM, ALCPL, ALCPV, ALCPF, ALCPS) : SQL de REQ_Table_Contrats absent.
 * - [COM-R3], [COM-R4], [COM-R5], [COM-R7] et contrôles de valeur de paramètre : procédures du socle (DEC-13, DEC-28).
 * - [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement) : la concurrence relève du serveur (DEC-26).
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 *
 * Sélection multiple : clic (une ligne), Ctrl+clic (ajoute ou retire), Ctrl+A (toutes les lignes affichées) ;
 * double-clic : « Consulter ».
 */

type Ton = 'info' | 'succes' | 'erreur';
type ModeFiche = 'Modif' | 'Visu';

interface Avis {
  texte: string;
  ton: Ton;
}

interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

interface LigneContrat {
  id: number;
  contrat: Contrat;
  codeApporteur: string;
  raisonSociale: string;
  cvi: string;
  accise: string;
  courtier: string;
  typeApport: string;
  zone: string;
  typeVin: string;
  typeProduit: string;
  site: string;
  volumeApports: number;
  alcoolApports: number;
  nombreApports: number;
  volMin: number;
  volMax: number;
}

interface References {
  apporteurs: Apporteurs[];
  types: ApportType[];
  zones: ZoneViticole[];
  typesVin: Typevin[];
  sites: SitesDistilleries[];
  courtiers: Courtiers[];
  apports: Apports[];
}

const FICHE = 'liste-des-contrats-fiche';
const LIGNES_PAR_PAGE = 50;
const REFERENCES_VIDES: References = { apporteurs: [], types: [], zones: [], typesVin: [], sites: [], courtiers: [], apports: [] };

/** Messages d'origine de la liste (docs/specs/table_contrat.md, Modele_Table_Mere). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  { nature: 'Question', texte: questionLignesNombreuses('[nombre]'), contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Erreur', texte: 'La suppression a été refusé.', contexte: 'Supprimer (Suppr) · refus de la base, avec le détail technique' },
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

function nombre(valeur: unknown): number {
  const lu = Number(valeur ?? 0);
  return Number.isFinite(lu) ? lu : 0;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function libelleDe<T>(liste: T[], cle: keyof T, id: unknown, champ: keyof T): string {
  if (id === undefined || id === null) return '';
  return texte(liste.find((element) => element[cle] === id)?.[champ]);
}

function construireLigne(contrat: Contrat, refs: References): LigneContrat {
  const apporteur = refs.apporteurs.find((a) => a.IDAPPORTEURS !== undefined && a.IDAPPORTEURS === contrat.IDAPPORTEURS);
  const type = refs.types.find((t) => t.IDAPPORT_TYPE !== undefined && t.IDAPPORT_TYPE === contrat.IDAPPORT_TYPE);
  const apports = refs.apports.filter((a) => a.IDCONTRAT !== undefined && a.IDCONTRAT === contrat.IDCONTRAT && !a.FLAGAPPORTANNULE);
  const bornes = calculerMinMax(type, nombre(contrat.VOLS), nombre(contrat.DEGS), nombre(contrat.APS));
  return {
    id: contrat.IDCONTRAT ?? 0,
    contrat,
    codeApporteur: texte(apporteur?.CODE_APPORTEUR),
    raisonSociale: texte(apporteur?.RAISON_SOCIALE),
    cvi: texte(apporteur?.NOCVI_EVV),
    accise: texte(apporteur?.NUM_ACCISE),
    courtier: libelleDe(refs.courtiers, 'IDCOURTIERS', apporteur?.IDCOURTIERS, 'RAISON_SOCIALE'),
    typeApport: texte(type?.LIBELLE),
    zone: libelleDe(refs.zones, 'IDZONE_VITICOLE', contrat.IDZONE_VITICOLE, 'LIBELLE'),
    typeVin: libelleDe(refs.typesVin, 'IDTYPEVIN', contrat.IDTYPEVIN, 'LIBELLE'),
    typeProduit: TYPES_PRODUIT.find((t) => t.code === contrat.TypeMLV)?.libelle ?? texte(contrat.TypeMLV),
    site: libelleDe(refs.sites, 'IDSITES_DISTILLERIES', contrat.IDSITES_DISTILLERIES, 'LIBELLE'),
    volumeApports: apports.reduce((somme, a) => somme + nombre(a.VOLUME), 0),
    alcoolApports: apports.reduce((somme, a) => somme + nombre(a.ALCP), 0),
    nombreApports: apports.length,
    volMin: bornes.volMin,
    volMax: bornes.volMax,
  };
}

/** Tri : numéro de contrat croissant, puis identifiant (déduction : l'ordre de REQ_Table_Contrats n'est pas connu). */
function parNumero(a: LigneContrat, b: LigneContrat): number {
  const ecart = nombre(a.contrat.NUMC) - nombre(b.contrat.NUMC);
  return ecart === 0 ? a.id - b.id : ecart;
}

/** Recherche : n° de contrat, code ou raison sociale de l'apporteur. */
function correspond(ligne: LigneContrat, recherche: string): boolean {
  const cherche = recherche.trim().toLowerCase();
  if (cherche === '') return true;
  return [texte(ligne.contrat.NUMC), ligne.codeApporteur, ligne.raisonSociale].some((valeur) => valeur.toLowerCase().includes(cherche));
}

function initiales(raisonSociale: string): string {
  return raisonSociale
    .split(/\s+/)
    .filter((mot) => mot !== '')
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

function nombreAffiches(n: number): string {
  return `${formatNombre(n)} ${n > 1 ? 'contrats affichés' : 'contrat affiché'}`;
}

function ouiNon(valeur: unknown): string {
  return valeur === true ? 'Oui' : 'Non';
}

interface PropsLigne {
  ligne: LigneContrat;
  choisie: boolean;
  onChoisir: (ligne: LigneContrat, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneContrat) => void;
}

function LigneDeContrat({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const c = ligne.contrat;
  const { solde, pourcentage } = soldeEtPourcentage(nombre(c.VOLS), ligne.volumeApports);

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
        <strong>{texte(c.NUMC)}</strong>
        <br />
        <small className="muted">{formatDate(c.DATEC)}</small>
      </td>
      <td>
        <CelluleTitre>
          <Avatar aria-hidden="true">{initiales(ligne.raisonSociale)}</Avatar>
          <span>
            <strong>
              <span>{ligne.codeApporteur}</span> · <span>{ligne.raisonSociale}</span>
            </strong>
            <br />
            <small className="muted">{[ligne.cvi && `CVI ${ligne.cvi}`, ligne.accise && `Accise ${ligne.accise}`].filter(Boolean).join(' · ')}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{ligne.typeApport}</span>
        <br />
        <small className="muted">{ligne.typeProduit}</small>
      </td>
      <td>
        <span>{ligne.zone}</span>
        <br />
        <small className="muted">{ligne.typeVin}</small>
      </td>
      <td className="table__num">{formatNombre(lireNombre(c.VOLS))}</td>
      <td className="table__num">{formatNombre(lireNombre(c.DEGS))}</td>
      <td className="table__num">{formatNombre(lireNombre(c.APS))}</td>
      <td className="table__num">
        <span>{formatNombre(ligne.volMin)}</span>
        <br />
        <small className="muted">{formatNombre(ligne.volMax)}</small>
      </td>
      <td className="table__num">
        <span>{formatNombre(ligne.volumeApports)}</span>
        <br />
        <small className="muted">{`${formatNombre(ligne.nombreApports)} apport(s)`}</small>
      </td>
      <td className="table__num">
        <span>{formatNombre(solde)}</span>
        <br />
        <small className="muted">{`${formatNombre(pourcentage * 100)} %`}</small>
      </td>
      <td>{ligne.site}</td>
      <td>{ligne.courtier}</td>
      <td>
        <span>{`Avance : ${ouiNon(c.AVANCE)}`}</span>
        <br />
        <small className="muted">{`Apuré : ${ouiNon(c.APURE)} · confirmé : ${ouiNon(c.APURECONF)}`}</small>
      </td>
      <td>{texte(c.TRANCHE)}</td>
      <td className="table__num muted">{texte(c.IDCONTRAT)}</td>
    </tr>
  );
}

export default function ListeDesContrats() {
  const contratsPort = useGateway(contratGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const typesPort = useGateway(apportTypeGateway);
  const zonesPort = useGateway(zoneViticoleGateway);
  const typesVinPort = useGateway(typevinGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const courtiersPort = useGateway(courtiersGateway);
  const apportsPort = useGateway(apportsGateway);
  const societePort = useGateway(societeGateway);

  const [contrats, setContrats] = useState<Contrat[]>([]);
  const [lue, setLue] = useState(false);
  const [refs, setRefs] = useState<References>(REFERENCES_VIDES);
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  const [choisies, setChoisies] = useState<ReadonlySet<number>>(new Set());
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

  /** RAD_AFFICHE : REQ_Table_Contrats sur la campagne en cours. */
  async function charger() {
    try {
      const [lus, societes] = await Promise.all([contratsPort.list(), societePort.list()]);
      setContrats(lus);
      setCampagne(societes[0]?.CampagneEnCours);
    } catch (cause) {
      afficherErreur(cause);
    }
    setLue(true);
  }

  useEffect(() => {
    void charger();
    Promise.all([apporteursPort.list(), typesPort.list(), zonesPort.list(), typesVinPort.list(), sitesPort.list(), courtiersPort.list(), apportsPort.list()])
      .then(([apporteurs, types, zones, typesVin, sites, courtiers, apports]) => setRefs({ apporteurs, types, zones, typesVin, sites, courtiers, apports }))
      .catch(afficherErreur);
  }, []);

  const deLaCampagne = contrats.filter((c) => campagne === undefined || campagne <= 0 || c.CAMPAGNE === campagne);
  const lignes = deLaCampagne.map((c) => construireLigne(c, refs)).sort(parNumero);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspond(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));

  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneContrat, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([ligne.id]);
      const suivant = new Set(courant);
      if (suivant.has(ligne.id)) suivant.delete(ligne.id);
      else suivant.add(ligne.id);
      return suivant;
    });
  }

  /** MDIOuvre_OU_Active(Fiche contrat, …, sModeOuverture, sFiltre) ; la liste est relue à la fermeture de la fiche. */
  function afficherFiche(mode: string, ids: number[]) {
    if (fiche !== undefined) return;
    ouvrir(FICHE, { mode, ids: ids.map(String).join('|') }, (resultat) => {
      if (resultat === true) afficher('Enregistré.', 'succes');
      void charger();
    });
  }

  /**
   * Ouvre_Fiche("Modif" / "Visu").
   * Règle d'origine : [TRA-R28] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R29] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Ne pas passer »
   * arrête (RETOUR).
   */
  function ouvrirFiche(mode: ModeFiche, action: string, ids: number[]) {
    if (ids.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    if (demandeConfirmationLignesNombreuses(ids.length)) {
      setQuestionLongue({ action, texte: questionLignesNombreuses(formatNombre(ids.length)), onPasser: () => afficherFiche(mode, ids) });
      return;
    }
    afficherFiche(mode, ids);
  }

  /** Ouvre_Fiche("Création") : [TRA-R27] le contrôle avant création ne refuse jamais un contrat. */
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

  function consulterLaLigne(ligne: LigneContrat) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /** Suppression ligne à ligne ; au premier refus, « La suppression a été refusé. » avec le détail, et arrêt. */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await contratsPort.remove(String(id));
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
   * Supprimer : liste vide, rien ; sinon :
   * Règle d'origine : [TRA-R30] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TRA-R31] confirmation, puis contrôle avant suppression (aucun cas pour CONTRAT).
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

  /** Garder : la liste n'affiche plus que les lignes choisies, jusqu'à « Tout Voir ». */
  function garder() {
    if (selection.length === 0) return;
    setGardees(new Set(selection.map((l) => l.id)));
    setPage(0);
  }

  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /** BtnOK : rend les identifiants choisis à l'appelant ; visible seulement en ouverture modale (DEC-30). */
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
  const legende = campagne !== undefined && campagne > 0 ? `Contrats de la campagne ${campagne}` : 'Contrats';
  const volumeSouscrit = affichees.reduce((somme, l) => somme + nombre(l.contrat.VOLS), 0);

  if (!lue) return <p className="muted">Chargement des contrats…</p>;

  return (
    <div data-page="liste-des-contrats">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des contrats</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des contrats</h1>
          <p className="page-subtitle">Contrats d'apport de la campagne : apporteur, type d'apport, souscription et suivi des apports.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Contrats</CarteTitre>
          <Badge>{nombreAffiches(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher un contrat">
          <Saisie
            className="search"
            type="search"
            id="ct-recherche"
            aria-label="Rechercher par n° de contrat ou apporteur"
            placeholder="N° de contrat ou apporteur"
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
                <th scope="col" aria-sort="ascending">
                  <span>N°contrat</span>
                  <br />
                  <small>Date d'agrément</small>
                </th>
                <th scope="col">
                  <span>Code apporteur</span> · <span>Raison sociale</span>
                </th>
                <th scope="col">
                  <span>Type d'apport</span>
                  <br />
                  <small>Type Produit</small>
                </th>
                <th scope="col">
                  <span>Zone Viti</span>
                  <br />
                  <small>Type Vin</small>
                </th>
                <th scope="col" className="table__num">
                  Volume souscrit
                </th>
                <th scope="col" className="table__num">
                  Degré souscrit
                </th>
                <th scope="col" className="table__num">
                  Alc.P. souscrit
                </th>
                <th scope="col" className="table__num">
                  <span>Volume minimum</span>
                  <br />
                  <small>Volume maximum</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Volume apports</span>
                  <br />
                  <small>Nb apports</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Solde Volume</span>
                  <br />
                  <small>% Volume</small>
                </th>
                <th scope="col">Site</th>
                <th scope="col">Courtier</th>
                <th scope="col">
                  <span>Avance</span>
                  <br />
                  <small>Apuré · Apuration confirmée</small>
                </th>
                <th scope="col">Tranche</th>
                <th scope="col" className="table__num">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((ligne) => (
                <LigneDeContrat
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
        {affichees.length === 0 && <Vide>Aucun contrat à afficher.</Vide>}
        <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{`${formatNombre(volumeSouscrit)} hl souscrits`}</Montant>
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
        <QuestionOuiNon question={QUESTION_SUPPRESSION} danger onOui={() => void supprimerLignes(questionSuppression)} onNon={() => setQuestionSuppression(null)} />
      )}
    </div>
  );
}
