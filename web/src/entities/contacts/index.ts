/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Contacts } from './model/contacts';
export { contactsGateway, type ContactsGateway } from './api/contacts.gateway';
