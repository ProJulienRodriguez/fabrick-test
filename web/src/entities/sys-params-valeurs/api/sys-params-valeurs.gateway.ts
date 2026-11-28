import { token } from '../../../shared/di';
import type { SysParamsValeurs } from '../model/sys-params-valeurs';

/** Port d'accès aux lignes de SYS_PARAMS_VALEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParamsValeursGateway {
  list(): Promise<SysParamsValeurs[]>;
  create(input: Record<string, unknown>): Promise<SysParamsValeurs>;
  update(id: string, input: Record<string, unknown>): Promise<SysParamsValeurs>;
  remove(id: string): Promise<void>;
}

export const sysParamsValeursGateway = token<SysParamsValeursGateway>("sys-params-valeurs");
