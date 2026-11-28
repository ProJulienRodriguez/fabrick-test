/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { UnitesStockages } from './model/unites-stockages';
export { unitesStockagesGateway, type UnitesStockagesGateway } from './api/unites-stockages.gateway';
