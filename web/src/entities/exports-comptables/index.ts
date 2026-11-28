/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ExportsComptables } from './model/exports-comptables';
export { exportsComptablesGateway, type ExportsComptablesGateway } from './api/exports-comptables.gateway';
