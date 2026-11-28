import { token } from '../../../shared/di';
import type { DistillerieApporteuse } from '../model/distillerie-apporteuse';

/** Port d'accès aux lignes de DISTILLERIE_APPORTEUSE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DistillerieApporteuseGateway {
  list(): Promise<DistillerieApporteuse[]>;
  create(input: Record<string, unknown>): Promise<DistillerieApporteuse>;
  update(id: string, input: Record<string, unknown>): Promise<DistillerieApporteuse>;
  remove(id: string): Promise<void>;
}

export const distillerieApporteuseGateway = token<DistillerieApporteuseGateway>("distillerie-apporteuse");
