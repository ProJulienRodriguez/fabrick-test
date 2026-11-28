/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { FamillesProduits } from './model/familles-produits';
export { famillesProduitsGateway, type FamillesProduitsGateway } from './api/familles-produits.gateway';
