/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { TvaTaux } from './model/tva-taux';
export { tvaTauxGateway, type TvaTauxGateway } from './api/tva-taux.gateway';
