/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Produits } from './model/produits';
export { produitsGateway, type ProduitsGateway } from './api/produits.gateway';
