/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Campagnes } from './model/campagnes';
export { campagnesGateway, type CampagnesGateway } from './api/campagnes.gateway';
