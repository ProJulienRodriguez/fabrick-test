/** Table d'origine SITES_DISTILLERIES : une ligne, telle que l'API la renvoie (/sites_distilleries). */
export interface SitesDistilleries {
  IDSITES_DISTILLERIES?: number;
  CODE_SITE?: string;
  LIBELLE?: string;
  CODE_APPORT?: string;
  NOM_SITE?: string;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  TELEPHONE1?: string;
  TELEPHONE2?: string;
  TELEPHONEPORTABLE?: string;
  TELECOPIE?: string;
  ADRESSEEMAIL?: string;
  ADRESSESITE?: string;
  CodeFRAgrimer?: string;
  GRPFRAgrimer?: string;
  INSE?: string;
  APE?: string;
  PPMCVI?: string;
  NUM_ACCISE?: string;
  NUM_TVA?: string;
  NUM_SIRET?: string;
  DATEHEURE_MODIFICATION?: string;
  IDDISTILLERIE_APPORTEUSE?: number;
  GENERATION_RELOGEMENT_ENTREE?: boolean;
  IDVITI_RECETTES_DOUANES?: number;
  Logo?: string;
  IDBANQUES?: number;
}
