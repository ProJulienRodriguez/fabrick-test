/** Table d'origine APPORT_FAMILLE : une ligne, telle que l'API la renvoie (/apport_famille). */
export interface ApportFamille {
  IDAPPORT_FAMILLE?: number;
  CODE?: string;
  LIBELLE?: string;
  CVOL?: boolean;
  CDEG?: boolean;
  CALC?: boolean;
  APURATION?: string;
  ABRUT?: boolean;
  ATARE?: boolean;
  ANET?: boolean;
  AVOL?: boolean;
  ADEGRE?: boolean;
  AALC?: boolean;
  DATEHEURE_MODIFICATION?: string;
}
