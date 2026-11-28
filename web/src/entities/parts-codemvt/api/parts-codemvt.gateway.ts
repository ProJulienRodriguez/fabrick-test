import { token } from '../../../shared/di';
import type { PartsCodemvt } from '../model/parts-codemvt';

/** Port d'accès aux lignes de PARTS_CODEMVT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PartsCodemvtGateway {
  list(): Promise<PartsCodemvt[]>;
  create(input: Record<string, unknown>): Promise<PartsCodemvt>;
  update(id: string, input: Record<string, unknown>): Promise<PartsCodemvt>;
  remove(id: string): Promise<void>;
}

export const partsCodemvtGateway = token<PartsCodemvtGateway>("parts-codemvt");
