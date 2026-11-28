/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EmailingDetailContacts } from './model/emailing-detail-contacts';
export { emailingDetailContactsGateway, type EmailingDetailContactsGateway } from './api/emailing-detail-contacts.gateway';
