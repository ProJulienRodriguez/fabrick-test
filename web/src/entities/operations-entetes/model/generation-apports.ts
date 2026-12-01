import type { FeuOperation, OperationSaisie } from './actions-operations';

/*
 * Génération des opérations d'apport (DECISIONS.md, « Le contrat du module ne prévoit pas de lire les
 * apports à générer… », hypothèse du référent technique, à valider) : lecture des apports à générer et
 * construction des opérations, faites par le serveur (DEC-26). Rien n'est calculé dans le navigateur.
 *
 * À reprendre : ces deux opérations ne sont pas encore au contrat du module (CONTRAT-LOT.md,
 * openapi.json) ; la forme des échanges ci-dessous suit la décision et reste à confirmer par le back L2.
 */

/** Une valeur décimale arrive en chaîne (DEC-33) ou en nombre. */
export type Decimal = number | string;

/** Un apport à générer : colonnes de la requête d'origine des apports (spécification de l'écran). */
export interface ApportAGenerer {
  IDAPPORTS?: number;
  CAMPAGNE?: string;
  LIBELLE_SITEDISTI?: string;
  DATE?: string;
  NUM_APPORT?: string;
  CODE_APPORTEUR?: string;
  RAISON_SOCIALE?: string;
  LIBELLE_APPORTTYPE?: string;
  NUMC?: string;
  LIBELLE_ZONE?: string;
  LIBELLE_PRODUIT?: string;
  LIBELLE_TYPEVIN?: string;
  TYPEMLV?: string;
  POIDSNET?: Decimal;
  VOLUME?: Decimal;
  DEGRE?: Decimal;
  ALCP?: Decimal;
  POIDSBRUT?: Decimal;
  TARE?: Decimal;
  DEGREA?: Decimal;
  TRANSPORT_ADHERENT?: boolean;
  NUM_DOC_ACCOMPAGNEMENT?: string;
  NUEMPD?: string;
  NUEMPA?: string;
  RAISON_SOCIALE_COURTIER?: string;
  NETRAF?: Decimal;
  ALCRAF?: Decimal;
  NETLAF?: Decimal;
  ALCLAF?: Decimal;
  FLFACTURE?: string;
  FLAGANALYSE?: boolean;
  FLAGAPPORTANNULE?: boolean;
  NUM_APPORTANNULE?: string;
  DATEANNULATION?: string;
  POIDSNETM?: Decimal;
  POIDSNETS?: Decimal;
  VOLUMEL?: Decimal;
  VOLUMEV?: Decimal;
  VOLUMEF?: Decimal;
  ALCPM?: Decimal;
  ALCPL?: Decimal;
  ALCPV?: Decimal;
  ALCPF?: Decimal;
  ALCPS?: Decimal;
  IDZONE_VITICOLE?: number;
  IDTYPEVIN?: number;
  FLAG_FICTIF?: boolean;
  IDAPPORT_TYPE?: number;
  IDAPPORTEURS?: number;
  IDCONTRAT?: number;
  IDPRODUITS?: number;
  IDSITES_DISTILLERIES?: number;
  IDSOUS_ENTREPOSITAIRES?: number;
  IDTRANSPORTEURS?: number;
  /** Libellé du transporteur (colonne liste de l'origine, liée à IDTRANSPORTEURS). */
  TRANSPORTEUR?: string;
  ID_REPARTION?: string;
  LIBELLE_PDT_PAIEMENT?: string;
  ESTINACTIF?: boolean;
}

/**
 * Filtres de la lecture des apports (origine : paramètres de la requête posés par l'affichage). Le serveur
 * ajoute les filtres fixes : campagne en cours, apport non rattaché, non fictif, non annulé.
 */
export interface FiltreApportsAGenerer {
  sites: number[];
  du?: string;
  au?: string;
  typeMLV: string;
  /** Types d'apport choisis (vide : tous). */
  typesApport: number[];
}

/** Demande de construction des opérations, sans état côté serveur : la liste cumulée des apports ajoutés. */
export interface DemandePreparationApports {
  dateGeneration: string;
  uneEntree: boolean;
  dateSurApport: boolean;
  apports: number[];
}

/** Une opération d'apport construite (temporaire) : l'opération à valider, son état et ses feux. */
export interface OperationApportPreparee {
  /** Opération saisie à envoyer à la validation ; chaque ligne d'entrée porte son `IDAPPORTS`. */
  operation: OperationSaisie;
  /** 0 correcte, 1 alerte, 2 ou -2 erreur (état de l'opération à l'origine). */
  etat: number;
  feux: FeuOperation[];
}
