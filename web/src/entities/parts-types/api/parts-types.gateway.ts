import { token } from '../../../shared/di';
import type { PartsTypes } from '../model/parts-types';

/** Port d'accès aux lignes de PARTS_TYPES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PartsTypesGateway {
  list(): Promise<PartsTypes[]>;
  create(input: Record<string, unknown>): Promise<PartsTypes>;
  update(id: string, input: Record<string, unknown>): Promise<PartsTypes>;
  remove(id: string): Promise<void>;
}

export const partsTypesGateway = token<PartsTypesGateway>("parts-types");
