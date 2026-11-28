/** Table d'origine ETAT_FRAGRIMER_ENTETE : une ligne, telle que l'API la renvoie (/etat_fragrimer_entete). */
export interface EtatFragrimerEntete {
  IDETAT_FRAGRIMER_ENTETE?: number;
  TypeEtat?: string;
  LIBELLE?: string;
  DateEtat?: string;
  DebutPeriode?: string;
  FinPeriode?: string;
  OBSERVATIONS?: string;
  Commentaire?: string;
  TypeMLV?: string;
  ALCPAAffecter?: number;
  VOLUMEAAffecter?: number;
  PDSAAffecter?: number;
  CoefObtentionAlcool?: number;
  AlcoolAObtenir?: number;
  AideDistillation?: boolean;
  Experimentation?: boolean;
  Collecte?: boolean;
  SoldeAnnexe?: boolean;
  Redistillation?: boolean;
  AideCarbuIndustrie?: boolean;
  DateExport?: string;
  Campagne?: number;
  IDAPPORT_TYPE?: number;
  IDSITES_DISTILLERIES_Apport?: number;
  IDSITES_DISTILLERIES_Annexe?: number;
  IDTYPE_ALCOOL?: number;
  TypeDeVin?: string;
  DATEHEURE_MODIFICATION?: string;
  ModeCalcul?: number;
  AlcoolLivre?: number;
  DateLivraison?: string;
}
