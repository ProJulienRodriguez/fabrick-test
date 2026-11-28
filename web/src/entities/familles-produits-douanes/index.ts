/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { FamillesProduitsDouanes } from './model/familles-produits-douanes';
export { famillesProduitsDouanesGateway, type FamillesProduitsDouanesGateway } from './api/familles-produits-douanes.gateway';
