/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Compteurs } from './model/compteurs';
export { compteursGateway, type CompteursGateway } from './api/compteurs.gateway';
