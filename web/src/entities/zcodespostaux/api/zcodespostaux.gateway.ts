import { token } from '../../../shared/di';
import type { Zcodespostaux } from '../model/zcodespostaux';

/** Port d'accès aux lignes de ZCODESPOSTAUX : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ZcodespostauxGateway {
  list(): Promise<Zcodespostaux[]>;
  create(input: Record<string, unknown>): Promise<Zcodespostaux>;
  update(id: string, input: Record<string, unknown>): Promise<Zcodespostaux>;
  remove(id: string): Promise<void>;
}

export const zcodespostauxGateway = token<ZcodespostauxGateway>("zcodespostaux");
