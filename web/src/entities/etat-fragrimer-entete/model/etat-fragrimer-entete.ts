/** Colonne décimale NUMERIC(24,6) : texte décimal au point (DEC-33, sans arrondi), ou nombre. */
export type NombreDecimal = number | string;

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
  ALCPAAffecter?: NombreDecimal;
  VOLUMEAAffecter?: NombreDecimal;
  PDSAAffecter?: number;
  CoefObtentionAlcool?: NombreDecimal;
  AlcoolAObtenir?: NombreDecimal;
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
  AlcoolLivre?: NombreDecimal;
  DateLivraison?: string;
}

/** Valeur numérique de l'API : nombre, ou texte décimal (DEC-33, précision passée en chaîne). */
export type NombreExpedition = number | string;

/**
 * Critères de la lecture « expéditions d'alcool » (Compilation annuelle des expéditions d'alcool FranceAgrimer, RAD_AFFICHE → Req_Table_OPERATIONS_LIGNES) :
 * période du / au (dates AAAA-MM-JJ) ; campagne transmise seulement si elle n'est pas vide ; site seulement s'il
 * est > 0. Le type d'opération vente et l'export de sortie à vrai sont fixés par le serveur.
 * Opération demandée au lead back (rapport du lot L3), pas encore dans CONTRAT-LOT.md.
 */
export interface CriteresExpeditionsAlcool {
  dateDu: string;
  dateAu: string;
  campagne?: string;
  idSite?: number;
}

/** Ligne renvoyée par la lecture « expéditions d'alcool » (colonnes de Table_ExportSortie). */
export interface ExpeditionAlcool {
  DATE_MVT?: string;
  CAMPAGNE?: string | number;
  NOMSITES_DISTILLERIES?: string;
  DIESITES_DISTILLERIES?: string;
  NOMSOUS_ENTREPOSITAIRE?: string;
  DIESOUS_ENTREPOSITAIRE?: string;
  NUM_DAE?: string;
  CLIENT?: string;
  DESTINATAIRE?: string;
  PRODUIT?: string;
  VOLUME?: NombreExpedition;
  DEGRE?: NombreExpedition;
  VOLUMEAP?: NombreExpedition;
}

/** Paramètres de requête de la lecture : campagne vide et site 0 ou absent ne sont pas transmis (RAD_AFFICHE). */
export function parametresExpeditions(criteres: CriteresExpeditionsAlcool): string {
  const parametres = new URLSearchParams({ du: criteres.dateDu, au: criteres.dateAu });
  const campagne = (criteres.campagne ?? '').trim();
  if (campagne !== '') parametres.set('campagne', campagne);
  if ((criteres.idSite ?? 0) > 0) parametres.set('idSite', String(criteres.idSite));
  return parametres.toString();
}
