/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysChampsComplementsDefinition } from './model/sys-champs-complements-definition';
export { sysChampsComplementsDefinitionGateway, type ColonneChampComplementaire, type SysChampsComplementsDefinitionGateway } from './api/sys-champs-complements-definition.gateway';
