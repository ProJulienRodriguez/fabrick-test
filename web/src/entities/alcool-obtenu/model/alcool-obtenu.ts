/** Table d'origine ALCOOL_OBTENU : une ligne, telle que l'API la renvoie (/alcool_obtenu). */
export interface AlcoolObtenu {
  IDALCOOL_OBTENU?: number;
  IDSITES_DISTILLERIES?: number;
  TypeMLV?: string;
  HLAlcoolObtenu?: number;
  CAMPAGNE?: number;
  DATEHEURE_MODIFICATION?: string;
  DegreObtenu?: number;
  DoitEtreAffecte?: boolean;
  DegreObtenuNonarrondi?: number;
}
