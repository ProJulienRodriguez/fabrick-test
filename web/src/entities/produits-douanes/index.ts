/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ProduitsDouanes } from './model/produits-douanes';
export { produitsDouanesGateway, type ProduitsDouanesGateway } from './api/produits-douanes.gateway';
