/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Cuves } from './model/cuves';
export { cuvesGateway, type CuvesGateway } from './api/cuves.gateway';
