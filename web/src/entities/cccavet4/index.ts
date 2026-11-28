/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Cccavet4 } from './model/cccavet4';
export { cccavet4Gateway, type Cccavet4Gateway } from './api/cccavet4.gateway';
