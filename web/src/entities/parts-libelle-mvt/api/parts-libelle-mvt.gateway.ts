import { token } from '../../../shared/di';
import type { PartsLibelleMvt } from '../model/parts-libelle-mvt';

/** Port d'accès aux lignes de PARTS_LIBELLE_MVT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PartsLibelleMvtGateway {
  list(): Promise<PartsLibelleMvt[]>;
  create(input: Record<string, unknown>): Promise<PartsLibelleMvt>;
  update(id: string, input: Record<string, unknown>): Promise<PartsLibelleMvt>;
  remove(id: string): Promise<void>;
}

export const partsLibelleMvtGateway = token<PartsLibelleMvtGateway>("parts-libelle-mvt");
