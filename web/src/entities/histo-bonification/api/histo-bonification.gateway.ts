import { token } from '../../../shared/di';
import type { HistoBonification } from '../model/histo-bonification';

/** Port d'accès aux lignes de HISTO_BONIFICATION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface HistoBonificationGateway {
  list(): Promise<HistoBonification[]>;
  create(input: Record<string, unknown>): Promise<HistoBonification>;
  update(id: string, input: Record<string, unknown>): Promise<HistoBonification>;
  remove(id: string): Promise<void>;
}

export const histoBonificationGateway = token<HistoBonificationGateway>("histo-bonification");
