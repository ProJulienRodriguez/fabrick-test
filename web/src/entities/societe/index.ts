/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Societe } from './model/societe';
export type { ConfirmationFinDeCampagne, DemandeFinDeCampagne, ResultatFinDeCampagne } from './model/fin-de-campagne';
export { societeGateway, type SocieteGateway } from './api/societe.gateway';
