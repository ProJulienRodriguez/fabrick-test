import { token } from '../../../shared/di';
import type { AlcoolObtenu } from '../model/alcool-obtenu';

/** Port d'accès aux lignes de ALCOOL_OBTENU : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface AlcoolObtenuGateway {
  list(): Promise<AlcoolObtenu[]>;
  create(input: Record<string, unknown>): Promise<AlcoolObtenu>;
  update(id: string, input: Record<string, unknown>): Promise<AlcoolObtenu>;
  remove(id: string): Promise<void>;
}

export const alcoolObtenuGateway = token<AlcoolObtenuGateway>("alcool-obtenu");
