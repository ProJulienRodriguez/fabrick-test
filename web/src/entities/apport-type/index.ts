/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApportType } from './model/apport-type';
export { apportTypeGateway, type ApportTypeGateway } from './api/apport-type.gateway';
