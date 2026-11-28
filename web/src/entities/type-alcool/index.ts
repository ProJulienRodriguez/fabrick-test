/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { TypeAlcool } from './model/type-alcool';
export { typeAlcoolGateway, type TypeAlcoolGateway } from './api/type-alcool.gateway';
