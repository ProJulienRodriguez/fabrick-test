/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { CriteresExpeditionsAlcool, EtatFragrimerEntete, ExpeditionAlcool, NombreDecimal, NombreExpedition } from './model/etat-fragrimer-entete';
export { parametresExpeditions } from './model/etat-fragrimer-entete';
export { etatFragrimerEnteteGateway, type EtatFragrimerEnteteGateway } from './api/etat-fragrimer-entete.gateway';
