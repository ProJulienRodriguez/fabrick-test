/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PartsCodemvt } from './model/parts-codemvt';
export { partsCodemvtGateway, type PartsCodemvtGateway } from './api/parts-codemvt.gateway';
