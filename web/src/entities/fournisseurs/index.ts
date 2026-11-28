/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Fournisseurs } from './model/fournisseurs';
export { fournisseursGateway, type FournisseursGateway } from './api/fournisseurs.gateway';
