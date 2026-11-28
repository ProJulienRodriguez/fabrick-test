/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EtatFragrimerApporteurs } from './model/etat-fragrimer-apporteurs';
export { etatFragrimerApporteursGateway, type EtatFragrimerApporteursGateway } from './api/etat-fragrimer-apporteurs.gateway';
