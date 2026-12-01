/**
 * Grille de saisie en masse de la collecte (fenêtre interne ZI_COLLECTE), d'après le contrat du module
 * (api/src/modules/dialogues-communs/CONTRAT.md, « ZI_COLLECTE »).
 */

/** Ligne de la grille Table_Req_Table_BASE_PAIEMENT_COLLECTE (AFFICHE_COLLECTE). Décimaux en chaîne (DEC-33). */
export interface LigneCollecteSaisie {
  /** 0 : apporteur sans collecte (ligne vide). */
  IDBASE_PAIEMENT_COLLECTE: number;
  IDAPPORTEURS: number;
  CODE_APPORTEUR: string;
  RAISON_SOCIALE: string;
  CAMPAGNE: number;
  ALCOOL: string;
  TARIF: string;
  MONTANT: string;
  FACTURE: string;
}

/** Filtre de la grille : apporteur reçu (0 = tous) et campagne choisie (0 = toutes). */
export interface FiltreSaisieCollecte {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
}

/** Ligne envoyée à l'enregistrement (Événement 20 de la grille). */
export interface SaisieCollecte {
  IDBASE_PAIEMENT_COLLECTE?: number;
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  ALCOOL: string;
  TARIF: string;
  MONTANT?: string;
}

/** Réponse de la suppression (Supp_COLLECTE) : faite, ou question Oui/Non d'origine à poser (409). */
export type ResultatSuppressionCollecte = { statut: 'faite' } | { statut: 'confirmation_requise'; question: string };
