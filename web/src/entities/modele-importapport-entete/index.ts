/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ModeleImportapportEntete } from './model/modele-importapport-entete';
export { modeleImportapportEnteteGateway, type ModeleImportapportEnteteGateway } from './api/modele-importapport-entete.gateway';
