/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Secteur } from './model/secteur';
export { secteurGateway, type SecteurGateway } from './api/secteur.gateway';
