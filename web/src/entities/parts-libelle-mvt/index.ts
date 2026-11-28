/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PartsLibelleMvt } from './model/parts-libelle-mvt';
export { partsLibelleMvtGateway, type PartsLibelleMvtGateway } from './api/parts-libelle-mvt.gateway';
