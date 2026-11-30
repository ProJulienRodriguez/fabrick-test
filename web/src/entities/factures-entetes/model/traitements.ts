/**
 * Traitements serveur du lot L8 décidés par l'équipe (option (a), DEC-26) : calcul et génération des préfactures,
 * calcul et enregistrement d'une préfacture, création d'un virement, génération des écritures d'une extraction
 * comptable. Routes proposées sous `/api/factures_entetes/` ; le back du lot reste juge des noms et des formes.
 * Questions d'origine (409 `confirmation_requise`) : la demande est renvoyée avec les questions déjà acceptées.
 */
import type { FeuPrefacture } from './facturation';

/** Issue d'un traitement : fait, ou question d'origine à poser avant de le renvoyer. */
export type Resultat<T> = { statut: 'fait'; resultat: T } | { statut: 'confirmation_requise'; question: string };

/** Ligne d'une préfacture calculée par le serveur (PREFACTURES_LIGNES). */
export interface LigneCalculee {
  IDPREFACTURES_LIGNES?: number;
  NUM_LIGNE?: number;
  IDPRODUITS_PAIEMENT?: number;
  LIBELLE_PRODUITS_PAIEMENT?: string;
  QTE?: number;
  DEGRE?: number;
  ALCP?: number;
  PU?: number;
  PN?: number;
  IDTVA_TAUX?: number;
  TVA_TAUX?: number;
}

/** Éclaté TVA calculé par le serveur (PREFACTURES_TVA_DETAIL). */
export interface TvaCalculee {
  IDTVA_TAUX?: number;
  TVA_TAUX?: number;
  MONTANT_HT?: number;
  MONTANT_TVA?: number;
  MONTANT_TTC?: number;
}

/** Préfacture calculée (tTabPrefactures de la génération, MaPrefacture de la fiche). */
export interface PrefactureCalculee {
  entete: Record<string, unknown> & {
    IDPREFACTURES_ENTETES?: number;
    IDAPPORTEURS?: number;
    CODE_APPORTEUR?: string;
    RAISON_SOCIALE?: string;
    IDSITES_DISTILLERIES?: number;
    DATE_REGLEMENT?: string;
    MONTANT_HT?: number;
    MONTANT_TVA?: number;
    MONTANT_TTC?: number;
  };
  /** COL_ValEtat : 0 correcte, 1 alerte, 2 erreur. */
  etat: 0 | 1 | 2;
  feux: FeuPrefacture[];
  lignes: LigneCalculee[];
  detailsTva: TvaCalculee[];
}

/** Sélection de Génération des préfactures (nType_generation 1 collectes, 2 apports). */
export interface DemandeGenerationPrefactures {
  typeGeneration: 1 | 2;
  DATE_GENERATION: string;
  DATE_REGLEMENT?: string;
  TITRE?: string;
  typeCollecte?: number;
  IDPRODUITS_PAIEMENT?: number;
  IDAPPORT_TYPE?: number;
  IDSITES_DISTILLERIES?: number;
  typeFacture?: number;
  repartitions?: number;
  facturation?: number;
  modeLigne?: number;
  destination?: number;
  impressionLigneProduit?: boolean;
  deductionCollecte?: boolean;
  /** Sélections reçues des listes (vides : toutes). */
  IDAPPORTEURS: number[];
  IDAPPORTS: number[];
  IDPRODUITS_PAIEMENT_SELECTION: number[];
  questionsConfirmees?: string[];
}

/** Préfacture de la fiche à calculer (Calcule_Prefacture) ou à enregistrer (Valide_Prefacture). */
export interface DemandePrefacture {
  entete: Record<string, unknown>;
  /** Lignes de la fiche ; une ligne sans identifiant est ajoutée (produit de paiement choisi). */
  lignes: LigneCalculee[];
  confirmeAvertissements?: boolean;
}

/** Création d'un virement (Validation_Local, RADApres_Enregistrement de Fiche virement). */
export interface DemandeVirement {
  virement: Record<string, unknown>;
  /** Factures retenues (colonne OK) et RIB de chacune. */
  factures: Array<{ IDFACTURES_ENTETES: number; IDCCCAVET4?: number }>;
  genererFichier: boolean;
  questionsConfirmees?: string[];
}

export interface VirementCree {
  virement: Record<string, unknown> & { IDVIREMENTS?: number };
  /** Contenu du fichier SEPA à produire par le composant local (DEC-40), s'il est demandé. */
  fichier?: string;
}

/** Ligne comptable (MonExtractionComptable.tTabLigneComptable). */
export interface LigneComptable {
  nIdLigne?: number;
  sNumPiece?: string;
  sDatePiece?: string;
  sDate?: string;
  sCodeJournal?: string;
  sTypeMontant?: string;
  sNumFact?: string;
  sTypeFacture?: string;
  sNUMC?: string;
  sNUM_CPT_General?: string;
  sNUM_CPT_Apporteur?: string;
  mDebit?: number;
  mCredit?: number;
  sModeReglement?: string;
  sSection_Analytique?: string;
  nIDPREFACTURES_ENTETES?: number;
  nIDFACTURES_ENTETES?: number;
}

/** Visualisation (`enregistrer: false`) ou création (`enregistrer: true`) d'une extraction comptable. */
export interface DemandeEcritures {
  extraction: Record<string, unknown>;
  /** Sel : factures dans (1) ou hors (2) de la sélection ; sélection reçue de la liste des préfactures. */
  dansSelection: boolean;
  IDPREFACTURES_ENTETES: number[];
  enregistrer: boolean;
  questionsConfirmees?: string[];
}

export interface EcrituresGenerees {
  lignes: LigneComptable[];
  extraction?: Record<string, unknown> & { IDEXPORTS_COMPTABLES?: number };
}
