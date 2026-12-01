/**
 * Grille des déclarations de récolte de la fenêtre interne ZI_DR_SV8, d'après le contrat du module
 * (api/src/modules/dialogues-communs/CONTRAT.md, « ZI_DR_SV8 »). Décimaux en chaîne (DEC-33).
 */

/** Réglages lus à l'ouverture (Déclarations globales : Parametre_Lit("Apporteurs[DRSV8]", …)). */
export interface ReglagesDrSv8 {
  IDSV8_PRODUIT_Defaut: number;
  IDZONE_VITICOLE_Defaut: number;
  RENDEMENT_PREVISIONNEL: number;
}

/** Ligne de Table_Req_Table_DECLARATION_RECOLTE (AFFICHE_DR). */
export interface LigneDeclarationSaisie {
  /** 0 : apporteur sans déclaration (ligne vide). */
  IDDECLARATION_RECOLTE: number;
  IDAPPORTEURS: number;
  CODE_APPORTEUR: string;
  NOCVI_EVV: string;
  RAISON_SOCIALE: string;
  GROUPEMENT: string;
  CAMPAGNE: number;
  VOLUME: string;
  DEGRE: string;
  VOLUME_LIES: string;
  SURFACE: string;
  ALCOOL_EN_FRANCHISE: string;
  RENDEMENT_KG_HL: string;
  ALCOOL_APPORTE_AILLEURS: string;
  VOLUME_SV8: string;
  ALCOOL_SV8: string;
  RENDEMENT: string;
  POIDSESTIME: string | null;
}

/** Filtre de la grille : apporteur reçu (0 = tous les actifs) et campagne choisie (0 = toutes). */
export interface FiltreSaisieDeclarations {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
}

/** Ligne envoyée à VALIDE_SAISIE_DR (Événement 20 de la grille, ou « Voir »). */
export interface SaisieDeclaration {
  IDDECLARATION_RECOLTE?: number;
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  VOLUME: string;
  DEGRE: string;
  VOLUME_LIES: string;
  SURFACE: string;
  ALCOOL_EN_FRANCHISE: string;
  RENDEMENT_KG_HL: string;
  ALCOOL_APPORTE_AILLEURS: string;
  VOLUME_SV8: string;
  VOLUME_SV8_MODIFIE: boolean;
  ALCOOL_SV8: string;
  ALCOOL_SV8_MODIFIE: boolean;
}

/** Réponse de VALIDE_SAISIE_DR : la déclaration écrite (null si la ligne est retirée) et le SV8 relu. */
export interface DeclarationEnregistree {
  declaration: { IDDECLARATION_RECOLTE?: number; VOLUME?: number | string; RENDEMENT_KG_HL?: number | string } | null;
  VOLUME_SV8: string;
  ALCOOL_SV8: string;
}
