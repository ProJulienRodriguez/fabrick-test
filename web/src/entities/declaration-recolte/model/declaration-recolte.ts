/** Table d'origine DECLARATION_RECOLTE : une ligne, telle que l'API la renvoie (/declaration_recolte). */
export interface DeclarationRecolte {
  IDDECLARATION_RECOLTE?: number;
  CAMPAGNE?: number;
  IDAPPORTEURS?: number;
  VOLUME?: number;
  DATEHEURE_MODIFICATION?: string;
  SURFACE?: number;
  ALCOOL_EN_FRANCHISE?: number;
  RENDEMENT_KG_HL?: number;
  VOLUME_LIES?: number;
  ALCOOL_APPORTE_AILLEURS?: number;
  DEGRE?: number;
}
