import { token } from '../../../shared/di';
import type { ModeleImportapportDetail } from '../model/modele-importapport-detail';

/** Port d'accès aux lignes de MODELE_IMPORTAPPORT_DETAIL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ModeleImportapportDetailGateway {
  list(): Promise<ModeleImportapportDetail[]>;
  create(input: Record<string, unknown>): Promise<ModeleImportapportDetail>;
  update(id: string, input: Record<string, unknown>): Promise<ModeleImportapportDetail>;
  remove(id: string): Promise<void>;
}

export const modeleImportapportDetailGateway = token<ModeleImportapportDetailGateway>("modele-importapport-detail");
