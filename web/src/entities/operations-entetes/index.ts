/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { OperationsEntetes } from './model/operations-entetes';
export type {
  DemandeSuppression,
  EtapeConfirmationSuppression,
  FeuOperation,
  LigneOperationSaisie,
  OperationSaisie,
  OperationValidee,
  ResultatAutorisation,
  ResultatSuppression,
  ResultatValidation,
} from './model/actions-operations';
export type {
  ApportAGenerer,
  Decimal,
  DemandePreparationApports,
  FiltreApportsAGenerer,
  OperationApportPreparee,
} from './model/generation-apports';
export { operationsEntetesGateway, type OperationsEntetesGateway } from './api/operations-entetes.gateway';
