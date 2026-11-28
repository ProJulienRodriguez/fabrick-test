/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EtatFragrimerDetail } from './model/etat-fragrimer-detail';
export { etatFragrimerDetailGateway, type EtatFragrimerDetailGateway } from './api/etat-fragrimer-detail.gateway';
