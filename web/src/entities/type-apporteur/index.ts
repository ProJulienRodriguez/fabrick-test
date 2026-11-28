/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { TypeApporteur } from './model/type-apporteur';
export { typeApporteurGateway, type TypeApporteurGateway } from './api/type-apporteur.gateway';
