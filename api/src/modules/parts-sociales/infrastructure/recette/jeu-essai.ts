import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';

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

export const MOUVEMENTS_JEU_ESSAI: readonly PartsHistoriqueMvt[] = [...MOUVEMENTS_2025, ...MOUVEMENTS_SUPPRIMABLES, MOUVEMENT_VALIDE_EN_COURS];
