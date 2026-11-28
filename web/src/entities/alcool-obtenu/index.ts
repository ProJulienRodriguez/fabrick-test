/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { AlcoolObtenu } from './model/alcool-obtenu';
export { alcoolObtenuGateway, type AlcoolObtenuGateway } from './api/alcool-obtenu.gateway';
