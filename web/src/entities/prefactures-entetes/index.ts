/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PrefacturesEntetes } from './model/prefactures-entetes';
export { prefacturesEntetesGateway, type PrefacturesEntetesGateway } from './api/prefactures-entetes.gateway';
