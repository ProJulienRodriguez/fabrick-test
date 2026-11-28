/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { CompteursAlcool } from './model/compteurs-alcool';
export { compteursAlcoolGateway, type CompteursAlcoolGateway } from './api/compteurs-alcool.gateway';
