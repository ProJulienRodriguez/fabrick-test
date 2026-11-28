/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { LienInternet } from './model/lien-internet';
export { lienInternetGateway, type LienInternetGateway } from './api/lien-internet.gateway';
