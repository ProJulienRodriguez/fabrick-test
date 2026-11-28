/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParamsValeurs } from './model/sys-params-valeurs';
export { sysParamsValeursGateway, type SysParamsValeursGateway } from './api/sys-params-valeurs.gateway';
