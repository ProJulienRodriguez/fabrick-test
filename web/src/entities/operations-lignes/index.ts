/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { OperationsLignes } from './model/operations-lignes';
export { operationsLignesGateway, type OperationsLignesGateway } from './api/operations-lignes.gateway';
