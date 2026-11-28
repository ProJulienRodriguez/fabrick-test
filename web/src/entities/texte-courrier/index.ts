/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { TexteCourrier } from './model/texte-courrier';
export { texteCourrierGateway, type TexteCourrierGateway } from './api/texte-courrier.gateway';
