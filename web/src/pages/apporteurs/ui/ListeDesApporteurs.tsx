// Écran construit sur sa maquette (docs/maquettes/table_apporteurs.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import './liste-des-apporteurs.css';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { courtiersGateway } from '../../../entities/courtiers';
import { depotsGateway } from '../../../entities/depots';
import { distillerieApporteuseGateway } from '../../../entities/distillerie-apporteuse';
import { modeReglementGateway } from '../../../entities/mode-reglement';
import { racineComptableGateway } from '../../../entities/racine-comptable';
import { secteurGateway } from '../../../entities/secteur';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { transporteursGateway } from '../../../entities/transporteurs';
import { typeApporteurGateway } from '../../../entities/type-apporteur';
import { vitiCommunesGateway } from '../../../entities/viti-communes';
import {
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Espace,
  FilAriane,
  GroupeBoutons,
  Grille,
  Icone,
  Libelle,
  Liste,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { DialogueCourant, fermer, navigate, ouvrir, useDialogues } from '../../../shared/router';
import { Dialogue, EtatOuiNon, Message, MessagesEcran, Pagination, QuestionOuiNon, ValeurAffichee, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  FILTRES_ACTIF,
  REFERENCES_APPORTEURS_VIDES,
  construireLigneApporteur,
  correspondARecherche,
  initialesApporteur,
  libelleNombreApporteurs,
  parCodeCroissant,
  questionSelectionNombreuse,
  retenuParFiltreActif,
  texte,
  type FiltreActif,
  type LigneListeApporteur,
  type ReferencesApporteurs,
} from '../model/liste-apporteurs';
import { filtreApporteursRecu, oublierFiltreApporteurs } from '../model/selection-rapide';
import FicheApporteur from './FicheApporteur';

/**
 * Liste des apporteurs (page `#/liste-des-apporteurs`, lot L5 — Apporteurs), modèle de liste mère.
 *
 * Données : `GET /apporteurs` ; les colonnes jointes de Req_Table_APPORTEURS (site, distillerie apporteuse,
 * groupement, type, commune, secteur, racine comptable, transporteur, mode de règlement, dépôt, courtier) sont
 * lues par les ressources de référence ; la « Somme » est le nombre d'apporteurs affichés, calculé par l'écran.
 *
 * À reprendre :
 * - Nombre de parts et valorisation (`NBR_PARTS_PS`, `VALORISATION_PS`, requête Req_Parts_Sociales_Solde) :
 *   solde des parts sociales du lot L11, absent des contrats ; les colonnes restent vides.
 * - Adresse de communication (`ADRESSE_COMMUNICATION`, Combos.Charge_Combo_Adresse_Communication) : libellés de la
 *   table en mémoire Tables_Memoires.tTab_ADRESSE_COMMUNICATION, absente de l'espace ; la valeur est affichée telle quelle.
 * - Filtre reçu à l'ouverture d'autres appelants que la sélection rapide (sélections d'autres écrans) : aucun ne
 *   transmet encore d'identifiants.
 *
 * Filtre reçu à l'ouverture (`sEnreg_Filtre_A_Ouverture`, `P_ID_IN` de RAD_AFFICHE) : après « Valider la sélection »
 * de la sélection rapide (Applique_Filtre_A_Liste), la liste n'affiche que les apporteurs retenus, jusqu'à « Tout Voir ».
 * - Contrôles des paramètres d'affichage à l'ouverture et à l'ouverture de la fiche ([COM-R3], [COM-R4], [COM-R5],
 *   [COM-R7] et contrôles de valeur de paramètre) : procédures du socle (paramètres d'affichage, DEC-28), aucune
 *   opération au contrat.
 * - Volet « Sélections » (Table_Select) : absent de la maquette ; « Garder » restreint la liste aux lignes choisies
 *   jusqu'à « Tout Voir » (les deux étapes de l'origine se font sur la liste), comme la liste des transferts (L1).
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Sécurisation des exports (RGPD_SECURISE_EXPORT) : sans export de table dans la page.
 *
 * Ouverture de la fiche (`MDIOuvre_OU_Active`) : la fiche s'ouvre au-dessus de la liste, qui reste affichée derrière
 * elle comme la fenêtre fille d'origine ; elle est ouverte par `ouvrir` (mode et identifiants choisis en valeurs,
 * `Genere_Filtre(Vrai)`) et affichée par la liste, sa route n'étant pas une route de dialogue du cadre. À sa
 * fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
 * Sélection multiple de la table d'origine : case « Apporteur » de chaque ligne (ajoute ou retire la ligne), clic sur
 * la ligne (la seule choisie), Ctrl+clic (ajoute ou retire), Ctrl+A (toutes les lignes affichées).
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

/** Question d'origine [APP2-R14] (« Passer » / « Ne pas passer »), posée avant d'ouvrir beaucoup de fiches. */
interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

type ModeFiche = 'Création' | 'Modif' | 'Visu';

const PAGE = 'liste-des-apporteurs';
const FICHE = 'fiche-apporteur';
const LIGNES_PAR_PAGE = 50;
const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Messages d'origine de la liste (docs/specs/table_apporteurs.md, docs/origine/table_apporteurs.md). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: "Supprimer (Suppr) · la base refuse la suppression d'une ligne ; la suppression s'arrête" },
  { nature: 'Erreur', texte: 'Accès protégé niveau [niveau] refusé.', contexte: "Nouveau (Inser), Mise à jour rapide · mot de passe d'un niveau insuffisant" },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre d’affichage mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · même cas' },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre inconnu' },
  { nature: 'Contrôle', texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur de paramètre trop longue' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1) · doit être numérique · doit être une date', contexte: 'Ouverture · valeur relue d’un type inattendu' },
  {
    nature: 'Contrôle',
    texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre] · a comme borne minimum : [borne] · a comme borne maximum : [borne]',
    contexte: 'Ouverture · valeur relue hors des limites définies',
  },
];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function ouTiret(valeur: string): string {
  return valeur === '' ? '—' : valeur;
}

function nombreApporteurs(nombre: number): string {
  return libelleNombreApporteurs(nombre, formatNombre(nombre));
}

function nombreAffiches(nombre: number): string {
  return `${nombreApporteurs(nombre)} ${nombre > 1 ? 'affichés' : 'affiché'}`;
}

interface PropsLigne {
  ligne: LigneListeApporteur;
  choisie: boolean;
  onChoisir: (ligne: LigneListeApporteur, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneListeApporteur) => void;
  onDetail: (ligne: LigneListeApporteur, event: MouseEvent<HTMLAnchorElement>) => void;
  onModifier: (ligne: LigneListeApporteur, event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Une ligne du tableau : case « Apporteur » ou Ctrl+clic pour l'ajouter ou la retirer, clic pour la choisir seule,
 * Ctrl+A pour choisir toute la liste, double-clic pour la consulter (Fin d'initialisation : DoubleClic = Consulter).
 */
function LigneListeApporteurs({ ligne, choisie, onChoisir, onToutChoisir, onConsulter, onDetail, onModifier }: Readonly<PropsLigne>) {
  const a = ligne.apporteur;
  const idRaison = `ap-${ligne.id}`;

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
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
        <CelluleTitre>
          <Case
            aria-label="Apporteur"
            aria-describedby={idRaison}
            checked={choisie}
            onClick={(event) => event.stopPropagation()}
            onChange={() => onChoisir(ligne, true)}
          />
          <Avatar>{initialesApporteur(a)}</Avatar>
          <span>
            <strong>
              <span>{texte(a.CODE_APPORTEUR)}</span> · <span id={idRaison}>{texte(a.RAISON_SOCIALE)}</span>
            </strong>
            <small>
              <span>{texte(a.NOM)}</span> <span>{texte(a.PRENOM)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{ligne.libelleSite}</span>
        <br />
        <small className="muted">{ligne.codeSite}</small>
      </td>
      <td>
        <span>{ligne.libelleType}</span>
        <br />
        <small className="muted">{ligne.codeType}</small>
      </td>
      <td>
        <span>{ligne.libelleDistillerie}</span>
        <br />
        <small className="muted">{ligne.codeDistillerie}</small>
      </td>
      <td>
        <span>{texte(a.VILLE)}</span>
        <br />
        <small className="muted">{texte(a.CODEPOSTAL)}</small>
      </td>
      <td>
        <span>{ligne.libelleSecteur}</span>
        <br />
        <small className="muted">{ligne.codeSecteur}</small>
      </td>
      <td className="table__num">
        {/* À reprendre : solde et valorisation des parts sociales (Req_Parts_Sociales_Solde, lot L11). */}
        <span>—</span>
        <br />
        <small className="muted">—</small>
      </td>
      <td>
        {a.ADHERENT ? (
          <Badge ton="info">
            <Point />
            Adhérent
          </Badge>
        ) : (
          <Badge>Non adhérent</Badge>
        )}
        <br />
        <small className="muted">{a.EST_INACTIF ? 'inactif' : 'actif'}</small>
      </td>
      <td className="table__actions">
        <GroupeBoutons>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} aria-describedby={idRaison} onClick={(event) => onDetail(ligne, event)}>
            <Icone nom="info" />
            Voir le détail
          </a>
          <a
            className="btn btn--ghost btn--icon btn--small"
            href={`#/${FICHE}`}
            aria-label={`Modifier la fiche de ${texte(a.RAISON_SOCIALE)}`}
            onClick={(event) => onModifier(ligne, event)}
          >
            <Icone nom="edit" />
          </a>
        </GroupeBoutons>
      </td>
    </tr>
  );
}

/** Détail de la ligne sélectionnée, en replis par sujet (maquette : identifiants techniques dans le dernier repli). */
function DetailApporteurSelectionne({ ligne }: Readonly<{ ligne: LigneListeApporteur }>) {
  const a: Apporteurs = ligne.apporteur;
  return (
    <section className="stack" id="detail-apporteur" aria-labelledby="t-detail">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-detail">{texte(a.RAISON_SOCIALE)}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>
          Apporteur {texte(a.CODE_APPORTEUR)} · {ouTiret(ligne.libelleSite)} · {ouTiret(ligne.libelleType)} · ligne sélectionnée
        </CarteSousTitre>
      </Carte>
      <Repli open titre={<h3 className="card__title" id="t-d-ident">Identification et statut</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Code apporteur groupement">{ligne.codeGroupement}</ValeurAffichee>
          <ValeurAffichee libelle="N° CVI (EVV)">{texte(a.NOCVI_EVV)}</ValeurAffichee>
          <ValeurAffichee libelle="Code commune">{ligne.codeCommune}</ValeurAffichee>
          <ValeurAffichee libelle="Registre du commerce">{texte(a.REGISTRE_COMMERCE)}</ValeurAffichee>
          <ValeurAffichee libelle="Apporteur de marc"><EtatOuiNon valeur={a.APPORTEUR_MARC} /></ValeurAffichee>
          <ValeurAffichee libelle="Apporteur partiel"><EtatOuiNon valeur={a.APPORTEUR_PARTIEL} /></ValeurAffichee>
          <ValeurAffichee libelle="Apporteur lies"><EtatOuiNon valeur={a.APPORTEUR_LIES} /></ValeurAffichee>
          <ValeurAffichee libelle="Enrichissement"><EtatOuiNon valeur={a.ENRICHISSEMENT} /></ValeurAffichee>
          <ValeurAffichee libelle="Rente"><EtatOuiNon valeur={a.RENTE} /></ValeurAffichee>
          <ValeurAffichee libelle="Demi-tarif"><EtatOuiNon valeur={a.DEMITARIF} /></ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-fisc">Fiscalité et numéros réglementaires</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Assujetti TVA"><EtatOuiNon valeur={a.ASSUJETTITVA} /></ValeurAffichee>
          <ValeurAffichee libelle="Numéro TVA">{texte(a.NUM_TVA)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro d'accise">{texte(a.NUM_ACCISE)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro bouilleur de cru">{texte(a.NUM_BOUILLEUR)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro de SIRET">{texte(a.NUM_SIRET)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-adresse">Adresse et contact</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Adresse 1">{texte(a.ADRESSE1)}</ValeurAffichee>
          <ValeurAffichee libelle="Adresse 2">{texte(a.ADRESSE2)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone 1">{texte(a.TELEPHONE1)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone 2">{texte(a.TELEPHONE2)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone portable">{texte(a.TELEPHONEPORTABLE)}</ValeurAffichee>
          <ValeurAffichee libelle="Télécopie">{texte(a.TELECOPIE)}</ValeurAffichee>
          <ValeurAffichee libelle="E-mail">{texte(a.ADRESSEEMAIL)}</ValeurAffichee>
          <ValeurAffichee libelle="Envoi par e-mailing"><EtatOuiNon valeur={a.ENVOI_EMAILING} /></ValeurAffichee>
          <ValeurAffichee libelle="Site internet">{texte(a.ADRESSESITE)}</ValeurAffichee>
          <ValeurAffichee libelle="Date de naissance">{formatDate(a.DATENAISSANCE)}</ValeurAffichee>
          {/* À reprendre : libellé de l'adresse de communication (Tables_Memoires.tTab_ADRESSE_COMMUNICATION, absente). */}
          <ValeurAffichee libelle="Adresse de communication">{texte(a.ADRESSE_COMMUNICATION)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-envoi">Adresse de l'exploitation</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Nom de l'exploitation">{texte(a.NOME)}</ValeurAffichee>
          <ValeurAffichee libelle="Adresse 1">{texte(a.ADRESSE1E)}</ValeurAffichee>
          <ValeurAffichee libelle="Adresse 2">{texte(a.ADRESSE2E)}</ValeurAffichee>
          <ValeurAffichee libelle="Code postal">{texte(a.CODEPOSTALE)}</ValeurAffichee>
          <ValeurAffichee libelle="Ville">{texte(a.VILLEE)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone 1">{texte(a.TELEPHONE1E)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone 2">{texte(a.TELEPHONE2E)}</ValeurAffichee>
          <ValeurAffichee libelle="Téléphone portable">{texte(a.TELEPHONEPORTABLEE)}</ValeurAffichee>
          <ValeurAffichee libelle="Télécopie">{texte(a.TELECOPIEE)}</ValeurAffichee>
          <ValeurAffichee libelle="E-mail">{texte(a.ADRESSEEMAILE)}</ValeurAffichee>
          <ValeurAffichee libelle="Envoi par e-mailing"><EtatOuiNon valeur={a.ENVOI_EMAILINGE} /></ValeurAffichee>
          <ValeurAffichee libelle="Site internet">{texte(a.ADRESSESITEE)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-compta">Comptabilité et règlement</h3>}>
        <Grille colonnes={4}>
          <div>
            <p className="label">Racine comptable</p>
            <p>
              <span>{ligne.libelleRacine}</span>
              <br />
              <small className="muted">{ligne.codeRacine}</small>
            </p>
          </div>
          <ValeurAffichee libelle="Numéro de compte comptable">{texte(a.NUM_CPT)}</ValeurAffichee>
          <div>
            <p className="label">Mode règlement</p>
            <p>
              <span>{ligne.libelleMode}</span>
              <br />
              <small className="muted">{ligne.codeMode}</small>
            </p>
          </div>
          <ValeurAffichee libelle="Mandat de facturation"><EtatOuiNon valeur={a.MANDAT} /></ValeurAffichee>
          <ValeurAffichee libelle="Date mandat de facturation">{formatDate(a.DATE_MANDAT)}</ValeurAffichee>
          <ValeurAffichee libelle="Matricule">{texte(a.NUM_MANDAT)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-adhesion">Adhésion, transport et observations</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Date d'adhésion">{formatDate(a.DATE_ADHESION)}</ValeurAffichee>
          <ValeurAffichee libelle="Date de fin d'engagement">{formatDate(a.DATE_FIN_ENGAGEMENT)}</ValeurAffichee>
          <ValeurAffichee libelle="Transporteur">{ligne.transporteur}</ValeurAffichee>
          <ValeurAffichee libelle="Transport adhérent"><EtatOuiNon valeur={a.TRANSPORT_ADHERENT} /></ValeurAffichee>
          <ValeurAffichee libelle="Dépôt">{ligne.depot}</ValeurAffichee>
          <ValeurAffichee libelle="Courtier">{ligne.courtier}</ValeurAffichee>
          <ValeurAffichee libelle="Observations" pleineLargeur>{texte(a.OBSERVATIONS)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title" id="t-d-ids">Identifiants techniques</h3>}>
        <Grille colonnes={4}>
          <ValeurAffichee libelle="Apporteur">{texte(a.IDAPPORTEURS)}</ValeurAffichee>
          <ValeurAffichee libelle="Site distillerie">{texte(a.IDSITES_DISTILLERIES)}</ValeurAffichee>
          <ValeurAffichee libelle="Distillerie apporteuse">{texte(a.IDDISTILLERIE_APPORTEUSE)}</ValeurAffichee>
          <ValeurAffichee libelle="Apporteur groupement">{texte(a.IDAPPORTEURS_GROUPEMENT)}</ValeurAffichee>
          <ValeurAffichee libelle="Type d'apporteur">{texte(a.IDTYPE_APPORTEUR)}</ValeurAffichee>
          <ValeurAffichee libelle="Commune">{texte(a.IDVITI_COMMUNES)}</ValeurAffichee>
          <ValeurAffichee libelle="Secteur">{texte(a.IDSECTEUR)}</ValeurAffichee>
          <ValeurAffichee libelle="Racine comptable">{texte(a.IDRACINE_COMPTABLE)}</ValeurAffichee>
          <ValeurAffichee libelle="Transporteur">{texte(a.IDTRANSPORTEURS)}</ValeurAffichee>
          <ValeurAffichee libelle="Mode de règlement">{texte(a.IDMODE_REGLEMENT)}</ValeurAffichee>
        </Grille>
      </Repli>
    </section>
  );
}

export default function ListeDesApporteurs() {
  const apporteursPort = useGateway(apporteursGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const distilleriesPort = useGateway(distillerieApporteuseGateway);
  const typesPort = useGateway(typeApporteurGateway);
  const communesPort = useGateway(vitiCommunesGateway);
  const secteursPort = useGateway(secteurGateway);
  const racinesPort = useGateway(racineComptableGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const modesPort = useGateway(modeReglementGateway);
  const depotsPort = useGateway(depotsGateway);
  const courtiersPort = useGateway(courtiersGateway);

  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [refs, setRefs] = useState<ReferencesApporteurs>(REFERENCES_APPORTEURS_VIDES);
  /** Sélecteur « Actif » : 1 à l'ouverture (Déclarations globales : `Sel_Actif=1`). */
  const [filtreActif, setFiltreActif] = useState<FiltreActif>(1);
  const [choisies, setChoisies] = useState<ReadonlySet<number>>(new Set());
  /** Lignes gardées (« Garder ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<ReadonlySet<number> | null>(null);
  /** sEnreg_Filtre_A_Ouverture : apporteurs retenus par la sélection rapide, lus une fois à l'ouverture. */
  const [filtreOuverture, setFiltreOuverture] = useState<ReadonlySet<number> | null>(filtreApporteursRecu);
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

  /** Origine (RAD_AFFICHE) : requête de la liste, relue à l'ouverture, après suppression et par « Tout Voir ». */
  async function charger() {
    try {
      setApporteurs(await apporteursPort.list());
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  useEffect(() => {
    // Le filtre reçu ne vaut que pour cette ouverture de la liste.
    oublierFiltreApporteurs();
    void charger();
    Promise.all([
      sitesPort.list(),
      distilleriesPort.list(),
      typesPort.list(),
      communesPort.list(),
      secteursPort.list(),
      racinesPort.list(),
      transporteursPort.list(),
      modesPort.list(),
      depotsPort.list(),
      courtiersPort.list(),
    ])
      .then(([sites, distilleries, types, communes, secteurs, racines, transporteurs, modes, depots, courtiers]) =>
        setRefs({ sites, distilleries, types, communes, secteurs, racines, transporteurs, modes, depots, courtiers }),
      )
      .catch(afficherErreur);
  }, []);

  const retenues = apporteurs
    .filter((a) => retenuParFiltreActif(a, filtreActif) && (filtreOuverture === null || filtreOuverture.has(Number(a.IDAPPORTEURS))))
    .map((a) => construireLigneApporteur(a, apporteurs, refs));
  const lignes = [...retenues].sort(parCodeCroissant);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspondARecherche(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));
  const detaillee = selection[0];

  /** Ctrl+A : toutes les lignes affichées (toutes pages) sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneListeApporteur, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([ligne.id]);
      const suivant = new Set(courant);
      if (suivant.has(ligne.id)) suivant.delete(ligne.id);
      else suivant.add(ligne.id);
      return suivant;
    });
  }

  /** Sélecteur « Actif » (À chaque modification : RAD_AFFICHE) : la liste est relue avec le nouveau filtre. */
  function changerFiltreActif(valeur: string) {
    setFiltreActif(Number(valeur) as FiltreActif);
    setPage(0);
    void charger();
  }

  /** Origine (`Sélection rapide` › Clic, `Menu_Selection_Rapide(APPORTEURS..Nom, 1)`) : écran de sélection rapide. */
  function selectionRapide(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    navigate('selection-rapide');
  }

  /**
   * Origine (`Mise à jour rapide` › Clic) : autorisation de niveau 3 « Mise à jour rapide des apporteurs », puis
   * l'écran de mise à jour rapide sur la table des apporteurs, et la liste est rafraîchie.
   * Règle d'origine : [COM-R6] mot de passe d'un niveau insuffisant → « Accès protégé niveau [nNiveauDemande] refusé. »
   * À reprendre : [COM-R6] demande d'autorisation (Gestion_Niveau_Securite.Demande_Autorisation) : aucune opération
   * d'autorisation de niveau au contrat (sources du composant de sécurité absentes, DEC-11).
   * Règle d'origine : [COM-R39] / [COM-R40] l'écran de mise à jour ne s'ouvre que pour une table déclarée
   * (`Fonctions_Internes.tTabMaj_Table`) : contrôle de la page de mise à jour rapide (lot L17).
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
   * La fiche apporteur lit le mode (« Création », « Modif », « Visu ») et les identifiants choisis (valeurs du
   * dialogue, `Genere_Filtre`) : elle s'ouvre sur le premier et ne parcourt que ceux-là, dans l'ordre transmis
   * (model/ouverture-fiche-apporteur.ts).
   */
  function afficherFiche(mode: ModeFiche, ids: number[]) {
    if (fiche !== undefined) return;
    ouvrir(FICHE, { mode, ids: ids.map(String).join('|') }, () => void charger());
  }

  /**
   * Origine (`Ouvre_Fiche("Modif" / "Visu")`) : sans ligne choisie, message ; à partir de 1 000 lignes, question.
   * Règle d'origine : [APP2-R13] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R14] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Passer » ouvre la
   * fiche, « Ne pas passer » arrête (`RETOUR`).
   * En modification, `BDD.Controle_Avant_Modifications(APPORTEURS, …, 2)` ne porte aucune règle pour les apporteurs
   * (docs/origine/procedures.md, Controle_Avant_Modifications : aucun cas APPORTEURS) : la fiche s'ouvre dans le mode
   * demandé.
   */
  function ouvrirFiche(mode: ModeFiche, action: string, ids: number[]) {
    const nombre = ids.length;
    if (nombre === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    // [APP2-R14] 1 000 lignes sélectionnées ou plus : question avant d'ouvrir la fiche.
    const question = questionSelectionNombreuse(nombre, formatNombre(nombre));
    if (question !== null) {
      setQuestionLongue({ action, texte: question, onPasser: () => afficherFiche(mode, ids) });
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
  function modifierLaLigne(ligne: LigneListeApporteur, event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    event.stopPropagation();
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Modif', 'Modifier (Ctrl+M)', [ligne.id]);
  }

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre). */
  function consulterLaLigne(ligne: LigneListeApporteur) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /** Lien « Voir le détail » (ajout de la maquette) : la ligne est choisie et son détail amené à l'écran. */
  function voirLeDetail(ligne: LigneListeApporteur, event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    event.stopPropagation();
    setChoisies(new Set([ligne.id]));
    window.requestAnimationFrame(() => document.getElementById('detail-apporteur')?.scrollIntoView());
  }

  /**
   * Origine (`Ouvre_Fiche("Création")`) : la fiche s'ouvre en création au-dessus de la liste, qui reste affichée.
   * Règle d'origine : [APP2-R12] `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` faux → la saisie reprend ; pour
   * les apporteurs, ce contrôle ne porte aucune règle (procedures.md, Controle_Avant_Modifications : cas
   * PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES seulement), il n'interrompt donc jamais la création.
   * Règle d'origine : [COM-R1] / [COM-R2] contrôles des seuls transferts d'apports en suppression
   * (`sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3`) : sans effet sur la création d'un apporteur.
   * Règle d'origine : [COM-R6] la demande de mot de passe de ce contrôle ne vise que la suppression des préfactures :
   * sans effet ici.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAvis(null);
    afficherFiche('Création', []);
  }

  /**
   * Suppression par le port, ligne à ligne ; au premier refus, le message d'origine avec le détail de l'API, et
   * arrêt (`sortir`) ; la liste est relue (RAD_AFFICHE).
   */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await apporteursPort.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setChoisies(new Set());
    await charger();
    if (refus === null) afficher('Enregistré.', 'succes');
    else afficher(`${SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, 'erreur');
  }

  /**
   * Origine (`Supprimer`) : liste vide, rien (`EstVide`) ; sans ligne choisie, message ; sinon confirmation, puis
   * suppression de chaque ligne et relecture de la liste.
   * Règle d'origine : [APP2-R15] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R16] `BDD.Controle_Avant_Modifications(APPORTEURS, sFiltre, 3)` faux → la suppression
   * s'arrête ; ce contrôle ne porte aucune règle pour les apporteurs (procedures.md) : la suppression se poursuit, le
   * serveur refuse au besoin (message affiché tel quel).
   * À reprendre : [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement) : sans équivalent
   * web, la concurrence relève du serveur (DEC-26).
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

  /** Origine (`ToutVoir`) : filtre retiré (`TableDésactiveFiltre`, `sEnreg_Filtre_A_Ouverture=""`), liste relue. */
  function toutVoir() {
    setGardees(null);
    setFiltreOuverture(null);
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
  const legende = `Apporteurs ${FILTRES_ACTIF.find((f) => f.valeur === filtreActif)?.libelle.toLowerCase() ?? ''} (colonnes principales ; la ligne sélectionnée est détaillée dessous)`;

  return (
    <>
      {fiche && (
        <DialogueCourant.Provider value={fiche.valeurs}>
          <FicheApporteur />
        </DialogueCourant.Provider>
      )}
      <div data-page={PAGE}>
        <FilAriane aria-label="Fil d'Ariane">
          <a href="#/ecran-principal">Accueil</a>
          <span aria-current="page">Liste des apporteurs</span>
        </FilAriane>
        <div className="page-header">
          <div>
            <h1 className="page-title">Liste des apporteurs</h1>
            <p className="page-subtitle">Viticulteurs et distilleries qui livrent la coopérative, avec leur site, leur statut et leurs parts sociales.</p>
          </div>
        </div>
        {avis && <Message texte={avis.texte} ton={avis.ton} />}
        <Pile data-page="liste-des-apporteurs">
          <Carte aria-labelledby="t-apporteurs">
            <CarteEnTete>
              <Icone nom="users" grande />
              <CarteTitre id="t-apporteurs">Apporteurs</CarteTitre>
              <Badge>{nombreAffiches(affichees.length)}</Badge>
            </CarteEnTete>
            <BarreOutils role="search" aria-label="Rechercher et filtrer les apporteurs">
              <Saisie
                className="search"
                type="search"
                id="ap-recherche"
                aria-label="Rechercher un apporteur par nom ou code"
                placeholder="Nom ou code apporteur"
                value={saisieRecherche}
                onChange={(event) => setSaisieRecherche(event.target.value)}
              />
              <Libelle htmlFor="ap-actif" className="muted">
                Actif
              </Libelle>
              <Liste id="ap-actif" value={String(filtreActif)} onChange={(event) => changerFiltreActif(event.target.value)}>
                {FILTRES_ACTIF.map((filtre) => (
                  <option key={filtre.valeur} value={filtre.valeur}>
                    {filtre.libelle}
                  </option>
                ))}
              </Liste>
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
              <a className="btn btn--ghost btn--small" href="#/selection-rapide" onClick={selectionRapide}>
                <Icone nom="filter" />
                Sélection rapide
              </a>
              <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
                <Icone nom="refresh" />
                Tout Voir
              </Bouton>
            </BarreOutils>
            <BarreOutils>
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
              <MenuDeroulant className="ap-menu" libelle="Plus d'actions" open>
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
                      <span>Code</span> · <span>Raison sociale</span>
                      <br />
                      <small>
                        <span>Nom</span> <span>Prénom</span>
                      </small>
                    </th>
                    <th scope="col">
                      <span>Site apporteur</span>
                      <br />
                      <small>Code site</small>
                    </th>
                    <th scope="col">
                      <span>Type d'apporteur</span>
                      <br />
                      <small>Code type</small>
                    </th>
                    <th scope="col">
                      <span>Distillerie apporteuse</span>
                      <br />
                      <small>Code</small>
                    </th>
                    <th scope="col">
                      <span>Ville</span>
                      <br />
                      <small>Code postal</small>
                    </th>
                    <th scope="col">
                      <span>Secteur</span>
                      <br />
                      <small>Code secteur</small>
                    </th>
                    <th scope="col" className="table__num">
                      <span>Nombre de parts</span>
                      <br />
                      <small>Valorisation</small>
                    </th>
                    <th scope="col">
                      <span>Adhérent</span>
                      <br />
                      <small>Inactif</small>
                    </th>
                    <th scope="col" className="table__actions">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lignesPage.map((ligne) => (
                    <LigneListeApporteurs
                      key={ligne.id}
                      ligne={ligne}
                      choisie={choisies.has(ligne.id)}
                      onChoisir={choisir}
                      onToutChoisir={toutChoisir}
                      onConsulter={consulterLaLigne}
                      onDetail={voirLeDetail}
                      onModifier={modifierLaLigne}
                    />
                  ))}
                </tbody>
              </Tableau>
            </ZoneTableau>
            {affichees.length === 0 && <Vide>Aucun apporteur à afficher.</Vide>}
            <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
          </Carte>
          {detaillee && <DetailApporteurSelectionne ligne={detaillee} />}
          <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
        </Pile>
        <CartePied>
          <span className="muted">Somme</span>
          <Montant>
            <strong>{nombreApporteurs(affichees.length)}</strong>
          </Montant>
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
    </>
  );
}
