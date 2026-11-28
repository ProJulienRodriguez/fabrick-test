/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Contrat } from './model/contrat';
export { contratGateway, type ContratGateway } from './api/contrat.gateway';
