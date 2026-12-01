/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { BasePaiementCollecte } from './model/base-paiement-collecte';
export type { FiltreSaisieCollecte, LigneCollecteSaisie, ResultatSuppressionCollecte, SaisieCollecte } from './model/saisie-collecte';
export { basePaiementCollecteGateway, type BasePaiementCollecteGateway } from './api/base-paiement-collecte.gateway';
