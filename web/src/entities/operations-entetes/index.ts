/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { OperationsEntetes } from './model/operations-entetes';
export { operationsEntetesGateway, type OperationsEntetesGateway } from './api/operations-entetes.gateway';
