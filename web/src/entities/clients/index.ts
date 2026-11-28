/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Clients } from './model/clients';
export { clientsGateway, type ClientsGateway } from './api/clients.gateway';
