/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Sv8Volume } from './model/sv8-volume';
export type { DemandeTauxSv8, DetailSv8, LigneSv8, ResultatChangementZone, SaisieLigneSv8, TauxSv8 } from './model/saisie-sv8';
export { sv8VolumeGateway, type Sv8VolumeGateway } from './api/sv8-volume.gateway';
