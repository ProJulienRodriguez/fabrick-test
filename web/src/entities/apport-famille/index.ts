/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApportFamille } from './model/apport-famille';
export { apportFamilleGateway, type ApportFamilleGateway } from './api/apport-famille.gateway';
