/** Table d'origine ALCOOL_OBTENU : une ligne. Chemin d'API /alcool_obtenu (openapi.json). */
export interface AlcoolObtenu {
  IDALCOOL_OBTENU?: number;
  IDSITES_DISTILLERIES?: number;
  TypeMLV?: string;
  HLAlcoolObtenu?: number;
  CAMPAGNE?: number;
  DATEHEURE_MODIFICATION?: string;
  DegreObtenu?: number;
  DoitEtreAffecte?: boolean;
  /** colonne d'origine DegréObtenuNonarrondi */
  DegreObtenuNonarrondi?: number;
}
