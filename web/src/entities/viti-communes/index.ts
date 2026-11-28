/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { VitiCommunes } from './model/viti-communes';
export { vitiCommunesGateway, type VitiCommunesGateway } from './api/viti-communes.gateway';
