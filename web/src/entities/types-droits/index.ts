/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { TypesDroits } from './model/types-droits';
export { typesDroitsGateway, type TypesDroitsGateway } from './api/types-droits.gateway';
