/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { OperationsLignesSupprimees } from './model/operations-lignes-supprimees';
export { operationsLignesSupprimeesGateway, type OperationsLignesSupprimeesGateway } from './api/operations-lignes-supprimees.gateway';
