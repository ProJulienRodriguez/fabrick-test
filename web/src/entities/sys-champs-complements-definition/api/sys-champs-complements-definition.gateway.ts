import { token } from '../../../shared/di';
import type { SysChampsComplementsDefinition } from '../model/sys-champs-complements-definition';

/** Port d'accès aux lignes de SYS_CHAMPS_COMPLEMENTS_DEFINITION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysChampsComplementsDefinitionGateway {
  list(): Promise<SysChampsComplementsDefinition[]>;
  create(input: Record<string, unknown>): Promise<SysChampsComplementsDefinition>;
  update(id: string, input: Record<string, unknown>): Promise<SysChampsComplementsDefinition>;
  remove(id: string): Promise<void>;
}

export const sysChampsComplementsDefinitionGateway = token<SysChampsComplementsDefinitionGateway>("sys-champs-complements-definition");
