import { token } from '../../../shared/di';
import type { ModeleImportapportEntete } from '../model/modele-importapport-entete';

/** Port d'accès aux lignes de MODELE_IMPORTAPPORT_ENTETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ModeleImportapportEnteteGateway {
  list(): Promise<ModeleImportapportEntete[]>;
  create(input: Record<string, unknown>): Promise<ModeleImportapportEntete>;
  update(id: string, input: Record<string, unknown>): Promise<ModeleImportapportEntete>;
  remove(id: string): Promise<void>;
}

export const modeleImportapportEnteteGateway = token<ModeleImportapportEnteteGateway>("modele-importapport-entete");
