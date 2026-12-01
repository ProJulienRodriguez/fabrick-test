/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApportTransfertRepartition } from './model/apport-transfert-repartition';
export type {
  ApportLieTransfert,
  DemandeEnregistrementTransferts,
  ResultatEnregistrementTransferts,
  TransfertAEnregistrer,
} from './model/enregistrement-transferts';
export { apportTransfertRepartitionGateway, type ApportTransfertRepartitionGateway } from './api/apport-transfert-repartition.gateway';
