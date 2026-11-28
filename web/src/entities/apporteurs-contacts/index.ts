/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApporteursContacts } from './model/apporteurs-contacts';
export { apporteursContactsGateway, type ApporteursContactsGateway } from './api/apporteurs-contacts.gateway';
