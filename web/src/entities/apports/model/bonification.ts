import type { Apports } from './apports';

/**
 * Lecture paginée des apports (CONTRAT-LOT.md, « Liste paginée ») : filtres d'égalité sur les propriétés de la table.
 */
export interface FiltresApports {
  CAMPAGNE?: number;
  IDAPPORT_TYPE?: number;
  TypeMLV?: string;
  page: number;
  taille: number;
}

/** Page d'apports rendue par `GET /api/apports/page`. */
export interface PageApports {
  elements: Apports[];
  total: number;
  page: number;
  taille: number;
}

/** Apport non analysé d'un apporteur, avec le degré bonifié calculé par l'écran. */
export interface ApportBonifie {
  idApport: number;
  /** Degré et Alc. P. avant bonification (historique de la bonification). */
  degreAvant?: number;
  alcpAvant?: number;
  degreBonif: number;
}

/** Apporteur bonifié, totaux et degrés calculés par l'écran (CONTRAT-LOT.md, `POST /api/apports/bonification-degre`). */
export interface ApporteurBonifie {
  codeApporteur?: string;
  raisonSociale?: string;
  alcpTotal: number;
  alcpBonif: number;
  degreMoyen?: number;
  degreBonifMoyen?: number;
  apports: ApportBonifie[];
}

/** Corps de la demande d'application des bonifications. */
export interface DemandeBonification {
  apporteurs: ApporteurBonifie[];
}

/** Compte rendu de l'origine : bonifications appliquées, répartitions à refaire. */
export interface CompteRenduBonification {
  bonificationsAppliquees: string[];
  repartitionsARefaire: string[];
}

/**
 * Issue de la demande : faite ; question de confirmation [COM-R43] (409) ; verrou des apports [COM-R44] (409),
 * « Réessayer » = renvoyer la demande.
 */
export type ResultatBonification =
  | { statut: 'fait'; resultat: CompteRenduBonification }
  | { statut: 'confirmation_requise'; question: string }
  | { statut: 'verrou'; question: string };
