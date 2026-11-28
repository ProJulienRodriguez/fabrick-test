/** Table d'origine CONTRAT : une ligne, telle que l'API la renvoie (/contrat). */
export interface Contrat {
  IDCONTRAT?: number;
  IDAPPORT_TYPE?: number;
  IDAPPORTEURS?: number;
  DATEHEURE_MODIFICATION?: string;
  NUMC?: number;
  DATEC?: string;
  IDTYPEVIN?: number;
  IDZONE_VITICOLE?: number;
  VOLS?: number;
  DEGS?: number;
  APS?: number;
  VOLE?: number;
  AVANCE?: boolean;
  OBSERVATION?: string;
  APURE?: boolean;
  APURECONF?: boolean;
  DATEECHP?: string;
  FLFACTURE?: string;
  FLAVANCE?: string;
  CAMPAGNE?: number;
  TypeMLV?: string;
  IDSITES_DISTILLERIES?: number;
  VOLSI?: number;
  DEGSI?: number;
  APSI?: number;
  TRANCHE?: string;
}
