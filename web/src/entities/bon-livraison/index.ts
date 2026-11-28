/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { BonLivraison } from './model/bon-livraison';
export { bonLivraisonGateway, type BonLivraisonGateway } from './api/bon-livraison.gateway';
