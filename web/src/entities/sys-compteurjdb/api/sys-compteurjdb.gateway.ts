import { token } from '../../../shared/di';
import type { SysCompteurJDB } from '../model/sys-compteurjdb';

/** Port d'accès aux lignes de SYS_CompteurJDB : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysCompteurJDBGateway {
  list(): Promise<SysCompteurJDB[]>;
  create(input: Record<string, unknown>): Promise<SysCompteurJDB>;
  update(id: string, input: Record<string, unknown>): Promise<SysCompteurJDB>;
  remove(id: string): Promise<void>;
}

export const sysCompteurJDBGateway = token<SysCompteurJDBGateway>("sys-compteurjdb");
