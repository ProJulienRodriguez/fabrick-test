/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PrefacturesTvaDetail } from './model/prefactures-tva-detail';
export { prefacturesTvaDetailGateway, type PrefacturesTvaDetailGateway } from './api/prefactures-tva-detail.gateway';
