/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { HistoBonification } from './model/histo-bonification';
export { histoBonificationGateway, type HistoBonificationGateway } from './api/histo-bonification.gateway';
