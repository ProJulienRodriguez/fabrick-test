/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EmailingEntete } from './model/emailing-entete';
export type { CorpsEnvoi, IssueEnvoi, LigneAEnvoyer, ModeEnvoi, ResultatEnvoi } from './model/envoi';
export { emailingEnteteGateway, type EmailingEnteteGateway } from './api/emailing-entete.gateway';
