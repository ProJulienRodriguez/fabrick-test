/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ModeleImportapportDetail } from './model/modele-importapport-detail';
export { modeleImportapportDetailGateway, type ModeleImportapportDetailGateway } from './api/modele-importapport-detail.gateway';
