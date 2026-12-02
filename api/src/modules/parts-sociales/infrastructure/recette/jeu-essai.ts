import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';
import type { ApporteurExport, ContactApporteur } from '../../domain/rules/export-ag';
import type { ExportAgEnMemoire } from '../persistence/lectures-export-ag.adapter';

/**
 * Jeu d'essai du lot L11 pour l'API en mémoire (recette sans base) : lignes FICTIVES reprises de
 * database/jeu-essai/parts-sociales.sql. Avec une base, c'est ce fichier SQL qui est chargé.
 *
 * Campagne : la liste s'ouvre sur « Campagne en cours » (RAD_AFFICHE l. 170-171, Sel_Campagne = 1 →
 * Variables.nCampagneEnCours, HLitPremier(SOCIETE)). Sans base, aucune société n'est lue : l'entier garde sa valeur par
 * défaut, 0. Les mouvements 110 à 115 sont donc rangés dans la campagne 0 (campagne en cours TELLE QUE L'APPLICATION LA
 * LIT en recette sans base), les mouvements 100 à 104 restent en 2025 (« Toutes les campagnes »).
 */

/** Campagne en cours lue sans société (valeur par défaut de Variables.nCampagneEnCours). */
const CAMPAGNE_SANS_SOCIETE = 0;

/** Mouvements 100 à 104 : mêmes lignes que parts-sociales.sql (campagne 2025). */
const MOUVEMENTS_2025: readonly PartsHistoriqueMvt[] = [
  { IDPARTS_HISTORIQUE: 100, CAMPAGNE: 2025, NUM_ORDRE: '000000101', NUM_FOLIO: 'F-ESS-1', DATE_MVT: '2025-03-31', IDPARTS_CODEMVT: 100, IDPARTS_TYPE: 100, IDAPPORTEURS: 100, DEBIT: 10, CREDIT: 0, LIBELLE: 'Souscription annuelle (essai)', OBSERVATION: '', MOUVEMENT_VALIDE: true },
  { IDPARTS_HISTORIQUE: 101, CAMPAGNE: 2025, NUM_ORDRE: '000000111', NUM_FOLIO: 'F-ESS-1', DATE_MVT: '2025-08-01', IDPARTS_CODEMVT: 100, IDPARTS_TYPE: 100, IDAPPORTEURS: 100, DEBIT: 5, CREDIT: 0, LIBELLE: 'Souscription complémentaire (essai)', OBSERVATION: '', MOUVEMENT_VALIDE: false },
  { IDPARTS_HISTORIQUE: 102, CAMPAGNE: 2025, NUM_ORDRE: '000000121', NUM_FOLIO: 'F-ESS-2', DATE_MVT: '2025-08-15', IDPARTS_CODEMVT: 101, IDPARTS_TYPE: 100, IDAPPORTEURS: 101, DEBIT: 2, CREDIT: 0, LIBELLE: 'Cession (essai) de ESS-101 à ESS-100', OBSERVATION: '', IDAPPORTEURS_CONTREPARTIE: 100, MOUVEMENT_VALIDE: false },
  { IDPARTS_HISTORIQUE: 103, CAMPAGNE: 2025, NUM_ORDRE: '000000122', NUM_FOLIO: 'F-ESS-2', DATE_MVT: '2025-08-15', IDPARTS_CODEMVT: 101, IDPARTS_TYPE: 100, IDAPPORTEURS: 100, DEBIT: 0, CREDIT: 2, LIBELLE: 'Cession (essai) de ESS-101 à ESS-100', OBSERVATION: '', IDAPPORTEURS_CONTREPARTIE: 101, MOUVEMENT_VALIDE: false },
  { IDPARTS_HISTORIQUE: 104, CAMPAGNE: 2025, NUM_ORDRE: '000000131', NUM_FOLIO: 'F-ESS-3', DATE_MVT: '2025-08-20', IDPARTS_CODEMVT: 100, IDPARTS_TYPE: 100, IDAPPORTEURS: 101, DEBIT: 2, CREDIT: 0, LIBELLE: 'Souscription (essai)', OBSERVATION: '', MOUVEMENT_VALIDE: false },
];

/**
 * Mouvements 110 à 114 de la campagne en cours : souscriptions non validées d'ESS-100, principales (NUM_ORDRE finit
 * par 1), sans contrepartie → supprimables ([COM-R37] et [COM-R38] ne s'appliquent pas). Plus petits numéros d'ordre :
 * la dernière ligne de la liste (tri décroissant) est l'une d'elles (« Supprimer (Suppr) — cas nominal »), assez de lignes
 * pour plusieurs suppressions. Datés du 15/12/2025, après la date de recette : un arrêté des parts ne les valide pas.
 */
const MOUVEMENTS_SUPPRIMABLES: readonly PartsHistoriqueMvt[] = [1, 2, 3, 4, 5].map((n) => ({
  IDPARTS_HISTORIQUE: 109 + n,
  CAMPAGNE: CAMPAGNE_SANS_SOCIETE,
  NUM_ORDRE: String(n * 10 + 1).padStart(9, '0'),
  NUM_FOLIO: 'F-ESS-4',
  DATE_MVT: '2025-12-15',
  IDPARTS_CODEMVT: 100,
  IDPARTS_TYPE: 100,
  IDAPPORTEURS: 100,
  DEBIT: 1,
  CREDIT: 0,
  LIBELLE: `Souscription (essai) n° ${n}`,
  OBSERVATION: '',
  MOUVEMENT_VALIDE: false,
}));

/**
 * Mouvement 115 de la campagne en cours : souscription validée, plus grand numéro d'ordre → première ligne de la liste ;
 * ouverte en modification, la fiche passe en consultation (« Mouvement validé (modification impossible) »), suppression
 * refusée [COM-R38].
 */
const MOUVEMENT_VALIDE_EN_COURS: PartsHistoriqueMvt = {
  IDPARTS_HISTORIQUE: 115,
  CAMPAGNE: CAMPAGNE_SANS_SOCIETE,
  NUM_ORDRE: '000000061',
  NUM_FOLIO: 'F-ESS-4',
  DATE_MVT: '2025-03-31',
  IDPARTS_CODEMVT: 100,
  IDPARTS_TYPE: 100,
  IDAPPORTEURS: 101,
  DEBIT: 3,
  CREDIT: 0,
  LIBELLE: 'Souscription validée (essai)',
  OBSERVATION: '',
  MOUVEMENT_VALIDE: true,
};

/**
 * Mouvements 116 à 119 de l'apporteur que la Fiche Apporteur ouvre sans base (groupement 103, premier apporteur amorcé,
 * voir apporteurs/infrastructure/recette/jeu-essai.ts) : onglet des parts de la fiche, « Consulter », « Supprimer » et
 * « Enlever » ([COM-R37], [COM-R38]). Campagne 2025 (pas la campagne en cours lue sans société, 0) : la liste de
 * l'historique, ouverte sur la campagne en cours, garde ses première (115) et dernière lignes. Préfixes 7 à 9, libres et
 * inférieurs au plus grand (13) : la numérotation des créations n'est pas changée (000000141).
 * - 116 (000000071) : souscription libre (non validée, sans contrepartie) → supprimable ;
 * - 117 (000000081) : souscription validée → suppression refusée [COM-R38], fiche en consultation ;
 * - 118 / 119 (000000091 / 000000092) : cession d'ESS-100 vers 103 ; 119, contrepartie portée par 103 → suppression
 *   refusée [COM-R37], fiche en consultation (« Mouvement de contrepartie (modification impossible) »).
 */
const MOUVEMENTS_FICHE_APPORTEUR: readonly PartsHistoriqueMvt[] = [
  { IDPARTS_HISTORIQUE: 116, CAMPAGNE: 2025, NUM_ORDRE: '000000071', NUM_FOLIO: 'F-ESS-5', DATE_MVT: '2025-12-15', IDPARTS_CODEMVT: 100, IDPARTS_TYPE: 100, IDAPPORTEURS: 103, DEBIT: 1, CREDIT: 0, LIBELLE: 'Souscription libre (essai)', OBSERVATION: '', MOUVEMENT_VALIDE: false },
  { IDPARTS_HISTORIQUE: 117, CAMPAGNE: 2025, NUM_ORDRE: '000000081', NUM_FOLIO: 'F-ESS-5', DATE_MVT: '2025-03-31', IDPARTS_CODEMVT: 100, IDPARTS_TYPE: 100, IDAPPORTEURS: 103, DEBIT: 2, CREDIT: 0, LIBELLE: 'Souscription validée (essai)', OBSERVATION: '', MOUVEMENT_VALIDE: true },
  { IDPARTS_HISTORIQUE: 118, CAMPAGNE: 2025, NUM_ORDRE: '000000091', NUM_FOLIO: 'F-ESS-5', DATE_MVT: '2025-12-15', IDPARTS_CODEMVT: 101, IDPARTS_TYPE: 100, IDAPPORTEURS: 100, DEBIT: 1, CREDIT: 0, LIBELLE: 'Cession (essai) de ESS-100 à ESS-GRP', OBSERVATION: '', IDAPPORTEURS_CONTREPARTIE: 103, MOUVEMENT_VALIDE: false },
  { IDPARTS_HISTORIQUE: 119, CAMPAGNE: 2025, NUM_ORDRE: '000000092', NUM_FOLIO: 'F-ESS-5', DATE_MVT: '2025-12-15', IDPARTS_CODEMVT: 101, IDPARTS_TYPE: 100, IDAPPORTEURS: 103, DEBIT: 0, CREDIT: 1, LIBELLE: 'Cession (essai) de ESS-100 à ESS-GRP', OBSERVATION: '', IDAPPORTEURS_CONTREPARTIE: 100, MOUVEMENT_VALIDE: false },
];

export const MOUVEMENTS_JEU_ESSAI: readonly PartsHistoriqueMvt[] = [
  ...MOUVEMENTS_2025,
  ...MOUVEMENTS_SUPPRIMABLES,
  MOUVEMENT_VALIDE_EN_COURS,
  ...MOUVEMENTS_FICHE_APPORTEUR,
];

const apporteurEssai = (idApporteur: number, codeApporteur: string, raisonSociale: string, estInactif = false): ApporteurExport => ({
  idApporteur,
  estInactif,
  codeApporteur,
  raisonSociale,
  numMandat: '',
  nom: 'Essai',
  prenom: codeApporteur,
  adresse1: 'Adresse masquée',
  adresse2: '',
  codePostal: '99999',
  ville: "Commune d'essai",
  adresseEmail: '',
});

const contactEssai = (idApporteur: number, idContact: number, invitationAg: boolean): ContactApporteur => ({
  idApporteur,
  idContact,
  invitationAg,
  nom: 'Fictif',
  prenom: `Contact ${idContact}`,
  libelleFonction: '',
  telephonePortable: '06 •• •• •• ••',
  adresse1: 'Adresse masquée',
  adresse2: '',
  codePostal: '99999',
  ville: "Commune d'essai",
  adresseEmail: '',
});

/**
 * Export « Invitation AG » sans base (lectures de APPORTEURS, APPORTS et contacts : doublure, DEC-04). Apporteurs fictifs
 * des dialogues communs (100, 101, 103) ; à la campagne lue sans société (0), ESS-100 (5 parts) et ESS-101 (3 parts) ont
 * un solde, ESS-GRP non (ses mouvements sont en 2025). ESS-100 a quatre contacts « invitation AG » (seuls les trois
 * premiers sont repris) et un contact sans invitation ; aucun apport (le type d'apport n'est pas paramétré sans base).
 * Téléphones masqués, aucune adresse e-mail.
 */
export const EXPORT_AG_JEU_ESSAI: ExportAgEnMemoire = {
  apporteurs: [apporteurEssai(100, 'ESS-100', 'EARL Essai Alpha'), apporteurEssai(101, 'ESS-101', 'SCEA Essai Beta'), apporteurEssai(103, 'ESS-GRP', 'Groupement Essai')],
  apports: [],
  contacts: [contactEssai(100, 100, true), contactEssai(100, 101, false), contactEssai(100, 102, true), contactEssai(100, 103, true), contactEssai(100, 104, true)],
};
