/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysParamsDefinitions } from './model/sys-params-definitions';
export { sysParamsDefinitionsGateway, type SysParamsDefinitionsGateway } from './api/sys-params-definitions.gateway';
