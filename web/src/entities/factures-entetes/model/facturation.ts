/**
 * Traitements de facturation du lot L8 (CONTRAT-LOT.md) : feux de la préfacture, passage d'une préfacture en
 * facture, passage d'un lot de préfactures en factures.
 */
import type { FacturesEntetes } from './factures-entetes';

/** Ventilation TVA envoyée au contrôle : taux de l'éclaté de la fiche. */
export interface DetailTvaControle {
  IDTVA_TAUX: number;
  TVA_TAUX: number;
}

/** Corps de `POST /factures_entetes/controler-prefacture` (tout facultatif). */
export interface DemandeControlePrefacture {
  IDPREFACTURES_ENTETES?: number;
  IDFACTURES_ENTETES?: number;
  NUM_PREFACTURE?: string;
  TYPE?: number;
  CAMPAGNE?: number;
  DATE_PREFACTURE?: string;
  IDAPPORTEURS?: number;
  MONTANT_HT?: number;
  MONTANT_TVA?: number;
  MONTANT_TTC?: number;
  nombreLignes?: number;
  detailsTva?: DetailTvaControle[];
  MONTANT_COLLECTE?: number;
  IDPREFACTURES_ENTETES_COLLECTE?: number;
}

/** Feu allumé : niveau 2 rouge, 1 orange. */
export interface FeuPrefacture {
  cle: string;
  niveau: number;
  message: string;
}

/** Réponse du contrôle : état global et feux allumés. */
export interface ControlePrefacture {
  etat: 'OK' | 'Orange' | 'Rouge';
  feux: FeuPrefacture[];
}

/** Passage d'une préfacture en facture : facture rendue, ou feux orange à confirmer (409). */
export type ResultatGeneration =
  | { statut: 'genere'; facture: FacturesEntetes }
  | { statut: 'avertissements_a_confirmer'; message: string };

/** Corps de `POST /factures_entetes/generer-lot` : listes vides = pas de filtre. */
export interface DemandeGenerationLot {
  IDPREFACTURES_ENTETES: number[];
  IDAPPORTEURS: number[];
  confirme?: boolean;
}

/** Passage d'un lot en factures : factures créées, ou question d'origine à poser (409). */
export type ResultatGenerationLot =
  | { statut: 'genere'; factures: FacturesEntetes[] }
  | { statut: 'confirmation_requise'; question: string };
