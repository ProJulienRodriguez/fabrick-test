/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { GestionGroupesUtilisateurs } from './model/gestion-groupes-utilisateurs';
export { gestionGroupesUtilisateursGateway, type GestionGroupesUtilisateursGateway } from './api/gestion-groupes-utilisateurs.gateway';
