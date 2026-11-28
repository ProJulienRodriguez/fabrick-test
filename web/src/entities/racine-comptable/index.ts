/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { RacineComptable } from './model/racine-comptable';
export { racineComptableGateway, type RacineComptableGateway } from './api/racine-comptable.gateway';
