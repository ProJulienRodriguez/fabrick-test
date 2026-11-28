/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { DistillerieApporteuse } from './model/distillerie-apporteuse';
export { distillerieApporteuseGateway, type DistillerieApporteuseGateway } from './api/distillerie-apporteuse.gateway';
