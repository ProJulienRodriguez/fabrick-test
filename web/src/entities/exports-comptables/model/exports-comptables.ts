/** Table d'origine EXPORTS_COMPTABLES : une ligne, telle que l'API la renvoie (/exports_comptables). */
export interface ExportsComptables {
  IDEXPORTS_COMPTABLES?: number;
  DATE_EXPORT?: string;
  DATEHEURE_MODIFICATION?: string;
  GENERATION_FACTURATION?: boolean;
  GENERATION_REGLEMENT?: boolean;
  CAMPAGNE?: number;
  TYPE?: number;
  DATE_DU?: string;
  DATE_AU?: string;
  FACTURE_DISTILLERIE?: boolean;
  FACTURE_GROUPEMENT?: boolean;
  LIBELLE_COMPTABLE?: string;
  LIBELLE?: string;
}
