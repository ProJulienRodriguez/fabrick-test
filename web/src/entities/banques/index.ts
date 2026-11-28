/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Banques } from './model/banques';
export { banquesGateway, type BanquesGateway } from './api/banques.gateway';
