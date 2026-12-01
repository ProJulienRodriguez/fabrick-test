import type { OperationsEntetes } from './operations-entetes';

/*
 * Opérations métier du module « Opérations de cave » (CONTRAT-LOT.md, DEC-26) : contrôle, validation
 * et suppression d'une opération. Les règles restent au serveur ; ces types décrivent les échanges.
 */

/** Un feu du contrôle d'une opération : 2 erreur bloquante (rouge), 1 avertissement (orange). */
export interface FeuOperation {
  cle: string;
  niveau: number;
  message: string;
}

/** Ligne d'entrée ou de sortie d'une opération saisie (colonnes de OPERATIONS_LIGNES). */
export type LigneOperationSaisie = Record<string, unknown>;

/** Corps commun d'une opération saisie (CONTRAT-LOT.md, « Corps commun d'une opération saisie »). */
export interface OperationSaisie {
  /** Colonnes de OPERATIONS_ENTETES ; avec `IDOPERATIONS_ENTETES`, il s'agit d'une modification. */
  entete: Partial<OperationsEntetes> & Record<string, unknown>;
  lignesEntrees?: LigneOperationSaisie[];
  lignesSorties?: LigneOperationSaisie[];
  CODE_SOUS_ENTREPOSITAIRE?: string;
  CODE_SOUS_ENTREPOSITAIRE_EXTERNE?: string;
  GENERATION_RELOGEMENT_ENTREE?: boolean;
  /** Réponse « Oui » à « Il y a des avertissements. Valider ? ». */
  confirmeAvertissements?: boolean;
  /** Réponse « Oui » à la question de confirmation de l'écran. */
  confirme?: boolean;
}

/** Opération enregistrée par la validation (réponse 201). */
export interface OperationValidee {
  entete: OperationsEntetes;
  lignes: Array<Record<string, unknown>>;
}

/** Issue de la validation : enregistrée, ou une question à poser avant de renvoyer la demande. */
export type ResultatValidation =
  | { statut: 'validee'; operation: OperationValidee }
  /** 409 `confirmation_requise` : renvoyer avec `confirme: true` sur Oui. */
  | { statut: 'confirmation_requise'; question: string }
  /** 409 `avertissements_a_confirmer` : renvoyer avec `confirmeAvertissements: true` sur Oui. */
  | { statut: 'avertissements_a_confirmer'; question: string };

/** Corps de la suppression : les champs s'ajoutent un par un, dans l'ordre des refus. */
export interface DemandeSuppression {
  motDePasse?: string;
  confirmeCompteurs?: boolean;
  confirme?: boolean;
  confirmeIrreversible?: boolean;
}

/**
 * Issue de la demande d'autorisation de niveau 3 pour saisir les index du compteur alcoolique
 * (`POST /operations_entetes/autoriser_compteur`, [OPE-R65], [COM-R6]) : aucune écriture.
 */
export type ResultatAutorisation =
  | { statut: 'accordee' }
  /** 409 `autorisation_requise` « Mot de passe : » : renvoyer avec `motDePasse`. */
  | { statut: 'autorisation_requise'; question: string }
  /** 400 « Accès protégé niveau 3 refusé. ». */
  | { statut: 'refusee'; message: string };

/** Drapeau de confirmation à ajouter à la demande de suppression. */
export type EtapeConfirmationSuppression = 'confirmeCompteurs' | 'confirme' | 'confirmeIrreversible';

/** Issue de la suppression : faite, ou une demande à satisfaire avant de la renvoyer. */
export type ResultatSuppression =
  | { statut: 'supprimee' }
  /** 409 `autorisation_requise` « Mot de passe : » : renvoyer avec `motDePasse`. */
  | { statut: 'autorisation_requise'; question: string }
  /** 409 `confirmation_requise` : renvoyer avec le drapeau `etape` à vrai sur Oui. */
  | { statut: 'confirmation_requise'; etape: EtapeConfirmationSuppression; question: string };
