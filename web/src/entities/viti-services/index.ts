/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { VitiServices } from './model/viti-services';
export { vitiServicesGateway, type VitiServicesGateway } from './api/viti-services.gateway';
