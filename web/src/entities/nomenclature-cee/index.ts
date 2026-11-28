/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { NomenclatureCee } from './model/nomenclature-cee';
export { nomenclatureCeeGateway, type NomenclatureCeeGateway } from './api/nomenclature-cee.gateway';
