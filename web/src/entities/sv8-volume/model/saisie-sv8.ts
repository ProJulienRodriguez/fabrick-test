/**
 * Détail SV8 de la fenêtre interne ZI_DR_SV8 (plan 2), d'après le contrat du module
 * (api/src/modules/dialogues-communs/CONTRAT.md, « ZI_DR_SV8 »). Décimaux en chaîne ou en nombre (DEC-33).
 */

/** Ligne SV8_VOLUME telle que l'API la rend dans le détail. */
export interface LigneSv8 {
  IDSV8_VOLUME?: number;
  CAMPAGNE?: number;
  IDSV8_PRODUIT?: number;
  IDAPPORTEURS?: number;
  IDZONE_VITICOLE?: number;
  HLPRO?: number | string | null;
  TAUX?: number | string | null;
  ALCLIV?: number | string | null;
  HLTOTAUX?: number | string | null;
}

/** AFFICHE_DETAIL_SV8 : apporteur, campagne et lignes SV8. */
export interface DetailSv8 {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  CODE_APPORTEUR: string;
  RAISON_SOCIALE: string;
  NOCVI_EVV: string;
  IDZONE_VITICOLE: number;
  /** Colonne « hectos totaux » visible (APPORTEURS.APPORTEUR_PARTIEL). */
  VOLUME_TOTAL_VISIBLE: boolean;
  lignes: LigneSv8[];
}

/** Réponse du choix de zone (CMB_ZONE_VITICOLE) : détail relu, ou question d'origine à poser (409). */
export type ResultatChangementZone = { statut: 'fait'; detail: DetailSv8 } | { statut: 'confirmation_requise'; question: string };

/** Ligne envoyée à l'Événement 20 de la grille SV8. */
export interface SaisieLigneSv8 {
  IDSV8_VOLUME?: number;
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  IDSV8_PRODUIT: number;
  IDZONE_VITICOLE: number;
  HLPRO: string;
  TAUX: string;
  ALCLIV: string;
  HLTOTAUX: string;
}

/** MAJ_TAUX_SV8 : zone et produit de la ligne, valeurs actuelles. */
export interface DemandeTauxSv8 {
  IDZONE_VITICOLE: number;
  IDSV8_PRODUIT: number;
  HLPRO: string;
  TAUX: string;
  ALCLIV: string;
}

export interface TauxSv8 {
  TAUX: number | string | null;
  ALCLIV: number | string | null;
}
