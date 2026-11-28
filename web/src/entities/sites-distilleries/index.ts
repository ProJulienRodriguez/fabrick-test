/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SitesDistilleries } from './model/sites-distilleries';
export { sitesDistilleriesGateway, type SitesDistilleriesGateway } from './api/sites-distilleries.gateway';
