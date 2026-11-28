/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Sv8Volume } from './model/sv8-volume';
export { sv8VolumeGateway, type Sv8VolumeGateway } from './api/sv8-volume.gateway';
