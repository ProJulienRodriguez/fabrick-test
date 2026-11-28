import { token } from '../../../shared/di';
import type { NomenclatureCee } from '../model/nomenclature-cee';

/** Port d'accès aux lignes de NOMENCLATURE_CEE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface NomenclatureCeeGateway {
  list(): Promise<NomenclatureCee[]>;
  create(input: Record<string, unknown>): Promise<NomenclatureCee>;
  update(id: string, input: Record<string, unknown>): Promise<NomenclatureCee>;
  remove(id: string): Promise<void>;
}

export const nomenclatureCeeGateway = token<NomenclatureCeeGateway>("nomenclature-cee");
