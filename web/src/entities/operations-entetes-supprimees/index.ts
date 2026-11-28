/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { OperationsEntetesSupprimees } from './model/operations-entetes-supprimees';
export { operationsEntetesSupprimeesGateway, type OperationsEntetesSupprimeesGateway } from './api/operations-entetes-supprimees.gateway';
