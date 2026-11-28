/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Apporteurs } from './model/apporteurs';
export { apporteursGateway, type ApporteursGateway } from './api/apporteurs.gateway';
