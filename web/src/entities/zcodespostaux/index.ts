/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Zcodespostaux } from './model/zcodespostaux';
export { zcodespostauxGateway, type ZcodespostauxGateway } from './api/zcodespostaux.gateway';
