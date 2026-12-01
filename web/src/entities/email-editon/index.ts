/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EmailEditon } from './model/email-editon';
export { emailEditonGateway, type EmailEditonGateway, type EcritureEmailEditon } from './api/email-editon.gateway';
