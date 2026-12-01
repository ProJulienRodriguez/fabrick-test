import { token } from '../../../shared/di';
import type { DemandeSuppression, FeuOperation, OperationSaisie, ResultatAutorisation, ResultatSuppression, ResultatValidation } from '../model/actions-operations';
import type { ApportAGenerer, DemandePreparationApports, FiltreApportsAGenerer, OperationApportPreparee } from '../model/generation-apports';
import type { OperationsEntetes } from '../model/operations-entetes';

/** Port d'accès aux lignes de OPERATIONS_ENTETES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface OperationsEntetesGateway {
  list(): Promise<OperationsEntetes[]>;
  /** Relecture d'un en-tête (`GET /operations_entetes/:id`) ; introuvable : erreur levée (404). */
  get(id: string): Promise<OperationsEntetes>;
  create(input: Record<string, unknown>): Promise<OperationsEntetes>;
  update(id: string, input: Record<string, unknown>): Promise<OperationsEntetes>;
  /** Suppression générique sans règle : les écrans suppriment par `supprimer`. */
  remove(id: string): Promise<void>;
  /** Contrôle d'une opération saisie (`POST /operations_entetes/controler`) : feux, aucune écriture. */
  controler(operation: OperationSaisie): Promise<FeuOperation[]>;
  /**
   * Validation d'une opération (`POST /operations_entetes/valider`) ; un refus de règle (400, premier
   * feu rouge) est levé avec le message de l'API.
   */
  valider(operation: OperationSaisie): Promise<ResultatValidation>;
  /** Suppression d'une opération avec ses règles (`POST /operations_entetes/:id/supprimer`). */
  supprimer(id: string, demande: DemandeSuppression): Promise<ResultatSuppression>;
  /**
   * Autorisation de niveau 3 pour saisir les index du compteur alcoolique
   * (`POST /operations_entetes/autoriser_compteur`, [OPE-R65], [COM-R6]) : aucune écriture.
   */
  autoriserCompteur(motDePasse?: string): Promise<ResultatAutorisation>;
  /**
   * Apports à générer (`GET /operations_entetes/apports_a_generer`).
   * À reprendre : opération pas encore au contrat du module (décision du référent technique, lot L2).
   */
  apportsAGenerer(filtre: FiltreApportsAGenerer): Promise<ApportAGenerer[]>;
  /**
   * Construction des opérations d'apport à partir des apports ajoutés
   * (`POST /operations_entetes/generer_apports/preparer`), sans écriture.
   * À reprendre : opération pas encore au contrat du module (décision du référent technique, lot L2).
   */
  preparerGenerationApports(demande: DemandePreparationApports): Promise<OperationApportPreparee[]>;
}

export const operationsEntetesGateway = token<OperationsEntetesGateway>("operations-entetes");
