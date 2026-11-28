/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PartsHistoriqueMvt } from './model/parts-historique-mvt';
export { partsHistoriqueMvtGateway, type PartsHistoriqueMvtGateway } from './api/parts-historique-mvt.gateway';
