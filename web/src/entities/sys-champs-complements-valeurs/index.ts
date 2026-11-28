/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { SysChampsComplementsValeurs } from './model/sys-champs-complements-valeurs';
export { sysChampsComplementsValeursGateway, type SysChampsComplementsValeursGateway } from './api/sys-champs-complements-valeurs.gateway';
