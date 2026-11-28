/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Virements } from './model/virements';
export { virementsGateway, type VirementsGateway } from './api/virements.gateway';
