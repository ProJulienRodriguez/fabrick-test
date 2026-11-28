/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { PrefacturesLignes } from './model/prefactures-lignes';
export { prefacturesLignesGateway, type PrefacturesLignesGateway } from './api/prefactures-lignes.gateway';
