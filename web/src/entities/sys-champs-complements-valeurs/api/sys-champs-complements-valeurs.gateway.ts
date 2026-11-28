import { token } from '../../../shared/di';
import type { SysChampsComplementsValeurs } from '../model/sys-champs-complements-valeurs';

/** Port d'accès aux lignes de SYS_CHAMPS_COMPLEMENTS_VALEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysChampsComplementsValeursGateway {
  list(): Promise<SysChampsComplementsValeurs[]>;
  create(input: Record<string, unknown>): Promise<SysChampsComplementsValeurs>;
  update(id: string, input: Record<string, unknown>): Promise<SysChampsComplementsValeurs>;
  remove(id: string): Promise<void>;
}

export const sysChampsComplementsValeursGateway = token<SysChampsComplementsValeursGateway>("sys-champs-complements-valeurs");
