/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PartsTypes } from './model/parts-types';
export { partsTypesGateway, type PartsTypesGateway } from './api/parts-types.gateway';
