/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApportTransfert } from './model/apport-transfert';
export { apportTransfertGateway, type ApportTransfertGateway } from './api/apport-transfert.gateway';
