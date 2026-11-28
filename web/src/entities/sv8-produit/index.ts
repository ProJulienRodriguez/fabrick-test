/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Sv8Produit } from './model/sv8-produit';
export { sv8ProduitGateway, type Sv8ProduitGateway } from './api/sv8-produit.gateway';
