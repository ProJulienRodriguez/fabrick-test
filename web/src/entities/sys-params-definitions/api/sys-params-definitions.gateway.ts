import { token } from '../../../shared/di';
import type { SysParamsDefinitions } from '../model/sys-params-definitions';

/** Port d'accès aux lignes de SYS_PARAMS_DEFINITIONS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysParamsDefinitionsGateway {
  list(): Promise<SysParamsDefinitions[]>;
  create(input: Record<string, unknown>): Promise<SysParamsDefinitions>;
  update(id: string, input: Record<string, unknown>): Promise<SysParamsDefinitions>;
  remove(id: string): Promise<void>;
}

export const sysParamsDefinitionsGateway = token<SysParamsDefinitionsGateway>("sys-params-definitions");
