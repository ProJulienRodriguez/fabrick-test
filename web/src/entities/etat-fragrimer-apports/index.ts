/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EtatFragrimerApports } from './model/etat-fragrimer-apports';
export { etatFragrimerApportsGateway, type EtatFragrimerApportsGateway } from './api/etat-fragrimer-apports.gateway';
