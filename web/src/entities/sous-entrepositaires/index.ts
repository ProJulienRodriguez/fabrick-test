/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SousEntrepositaires } from './model/sous-entrepositaires';
export { sousEntrepositairesGateway, type SousEntrepositairesGateway } from './api/sous-entrepositaires.gateway';
