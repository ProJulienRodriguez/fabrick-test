/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PiecesJointes } from './model/pieces-jointes';
export { piecesJointesGateway, type PiecesJointesGateway } from './api/pieces-jointes.gateway';
