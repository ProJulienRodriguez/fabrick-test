/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ModeReglement } from './model/mode-reglement';
export { modeReglementGateway, type ModeReglementGateway } from './api/mode-reglement.gateway';
