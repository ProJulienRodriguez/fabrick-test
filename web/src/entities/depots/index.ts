/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Depots } from './model/depots';
export { depotsGateway, type DepotsGateway } from './api/depots.gateway';
