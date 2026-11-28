/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Courtiers } from './model/courtiers';
export { courtiersGateway, type CourtiersGateway } from './api/courtiers.gateway';
