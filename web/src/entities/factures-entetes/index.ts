/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { FacturesEntetes } from './model/factures-entetes';
export { facturesEntetesGateway, type FacturesEntetesGateway } from './api/factures-entetes.gateway';
