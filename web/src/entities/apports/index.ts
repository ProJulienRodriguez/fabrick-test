/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Apports } from './model/apports';
export { apportsGateway, type ApportsGateway } from './api/apports.gateway';
