/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { DeclarationRecolte } from './model/declaration-recolte';
export { declarationRecolteGateway, type DeclarationRecolteGateway } from './api/declaration-recolte.gateway';
