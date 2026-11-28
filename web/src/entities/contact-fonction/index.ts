/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ContactFonction } from './model/contact-fonction';
export { contactFonctionGateway, type ContactFonctionGateway } from './api/contact-fonction.gateway';
