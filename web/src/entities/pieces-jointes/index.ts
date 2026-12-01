/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PiecesJointes } from './model/pieces-jointes';
export type { FicheDeVersion } from './model/fiche-de-version';
export { trierFichesDeVersion } from './model/fiches-de-version';
export { piecesJointesGateway, type PiecesJointesGateway } from './api/pieces-jointes.gateway';
