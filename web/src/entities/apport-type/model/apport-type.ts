/** Table d'origine APPORT_TYPE : une ligne, telle que l'API la renvoie (/apport_type). */
export interface ApportType {
  IDAPPORT_TYPE?: number;
  CODE?: string;
  LIBELLE?: string;
  IDAPPORT_FAMILLE?: number;
  REGL?: string;
  SANSCONTRAT?: boolean;
  TVP?: number;
  TVM?: number;
  TDP?: number;
  TCLIENTX?: number;
  TAP?: number;
  TAM?: number;
  OBSERVATION?: string;
  MODEECH?: number;
  BPDAPP?: number;
  NBRMOIS?: number;
  NBRJOURS?: number;
  DTECH?: string;
  TAUXR?: number;
  TAUXP?: number;
  DATEHEURE_MODIFICATION?: string;
  CodeFrAgriMer?: string;
  CodeFrAgriMerTypeVin?: string;
  APPORTPERIODEDEBUT?: string;
  APPORTPERIODEFIN?: string;
  APPORTANNEEDEBUT?: number;
  APPORTANNEEFIN?: number;
}
