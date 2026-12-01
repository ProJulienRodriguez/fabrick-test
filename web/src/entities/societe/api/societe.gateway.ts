import { token } from '../../../shared/di';
import type { Societe } from '../model/societe';
import type { DemandeFinDeCampagne, ResultatFinDeCampagne } from '../model/fin-de-campagne';

/** Port d'accès aux lignes de SOCIETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SocieteGateway {
  list(): Promise<Societe[]>;
  create(input: Record<string, unknown>): Promise<Societe>;
  update(id: string, input: Record<string, unknown>): Promise<Societe>;
  remove(id: string): Promise<void>;
  /** Fin de campagne (CONTRAT-LOT.md, `POST /api/societe/fin-de-campagne`). */
  finDeCampagne(demande: DemandeFinDeCampagne): Promise<ResultatFinDeCampagne>;
}

export const societeGateway = token<SocieteGateway>("societe");
