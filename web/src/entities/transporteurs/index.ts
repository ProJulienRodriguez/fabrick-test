/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Transporteurs } from './model/transporteurs';
export { transporteursGateway, type TransporteursGateway } from './api/transporteurs.gateway';
