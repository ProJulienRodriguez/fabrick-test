/** Table d'origine COMPTEURS : une ligne, telle que l'API la renvoie (/compteurs). */
export interface Compteurs {
  IDCOMPTEURS?: number;
  COMPTEUR_OPERATION?: number;
  COMPTEUR_PARTS?: number;
  COMPTEUR_REPARTITIONS_APPORTS?: number;
  COMPTEUR_PREFACTURES_COLLECTES?: number;
  COMPTEUR_PREFACTURES_APPORTS?: number;
  COMPTEUR_PREFACTURES_MANUELS?: number;
  COMPTEUR_FACTURES?: number;
  COMPTEUR_CPT?: number;
  COMPTEUR_DAE?: number;
  COMPTEUR_DSAE?: number;
  COMPTEUR_PREFACTURES_GROUPEMENTS?: number;
}
