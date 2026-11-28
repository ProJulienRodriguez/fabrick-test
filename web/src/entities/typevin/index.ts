/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Typevin } from './model/typevin';
export { typevinGateway, type TypevinGateway } from './api/typevin.gateway';
