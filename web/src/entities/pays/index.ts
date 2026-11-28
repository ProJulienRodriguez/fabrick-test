/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Pays } from './model/pays';
export { paysGateway, type PaysGateway } from './api/pays.gateway';
