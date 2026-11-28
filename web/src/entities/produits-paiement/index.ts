/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ProduitsPaiement } from './model/produits-paiement';
export { produitsPaiementGateway, type ProduitsPaiementGateway } from './api/produits-paiement.gateway';
