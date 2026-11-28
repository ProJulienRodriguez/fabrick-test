/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ZoneViticole } from './model/zone-viticole';
export { zoneViticoleGateway, type ZoneViticoleGateway } from './api/zone-viticole.gateway';
