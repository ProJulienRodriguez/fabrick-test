/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Apports } from './model/apports';
export type {
  ApportBonifie,
  ApporteurBonifie,
  CompteRenduBonification,
  DemandeBonification,
  FiltresApports,
  PageApports,
  ResultatBonification,
} from './model/bonification';
export { apportsGateway, type ApportsGateway } from './api/apports.gateway';
