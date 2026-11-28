import { token } from '../../../shared/di';
import type { Transporteurs } from '../model/transporteurs';

/** Port d'accès aux lignes de TRANSPORTEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TransporteursGateway {
  list(): Promise<Transporteurs[]>;
  create(input: Record<string, unknown>): Promise<Transporteurs>;
  update(id: string, input: Record<string, unknown>): Promise<Transporteurs>;
  remove(id: string): Promise<void>;
}

export const transporteursGateway = token<TransporteursGateway>("transporteurs");
