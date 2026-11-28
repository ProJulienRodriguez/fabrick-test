/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { VitiRecettesDouanes } from './model/viti-recettes-douanes';
export { vitiRecettesDouanesGateway, type VitiRecettesDouanesGateway } from './api/viti-recettes-douanes.gateway';
