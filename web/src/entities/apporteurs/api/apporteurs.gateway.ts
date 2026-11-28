import { token } from '../../../shared/di';
import type { Apporteurs } from '../model/apporteurs';

/** Port d'accès aux lignes de APPORTEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApporteursGateway {
  list(): Promise<Apporteurs[]>;
  create(input: Record<string, unknown>): Promise<Apporteurs>;
  update(id: string, input: Record<string, unknown>): Promise<Apporteurs>;
  remove(id: string): Promise<void>;
}

export const apporteursGateway = token<ApporteursGateway>("apporteurs");
