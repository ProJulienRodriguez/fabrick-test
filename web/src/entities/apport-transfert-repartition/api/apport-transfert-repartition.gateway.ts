import { token } from '../../../shared/di';
import type { ApportTransfertRepartition } from '../model/apport-transfert-repartition';
import type { DemandeEnregistrementTransferts, ResultatEnregistrementTransferts } from '../model/enregistrement-transferts';

/** Port d'accès aux lignes de APPORT_TRANSFERT_REPARTITION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportTransfertRepartitionGateway {
  list(): Promise<ApportTransfertRepartition[]>;
  create(input: Record<string, unknown>): Promise<ApportTransfertRepartition>;
  update(id: string, input: Record<string, unknown>): Promise<ApportTransfertRepartition>;
  remove(id: string): Promise<void>;
  /** « Enregistrer » des transferts de l'Apurement SV8 : liaisons modifiées, supprimées, créées en une transaction. */
  enregistrerTransferts(demande: DemandeEnregistrementTransferts): Promise<ResultatEnregistrementTransferts>;
}

export const apportTransfertRepartitionGateway = token<ApportTransfertRepartitionGateway>("apport-transfert-repartition");
