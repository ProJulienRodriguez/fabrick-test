/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { FamillesProduitsPaiement } from './model/familles-produits-paiement';
export { famillesProduitsPaiementGateway, type FamillesProduitsPaiementGateway } from './api/familles-produits-paiement.gateway';
