/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EmailingDetail } from './model/emailing-detail';
export { emailingDetailGateway, type EmailingDetailGateway } from './api/emailing-detail.gateway';
