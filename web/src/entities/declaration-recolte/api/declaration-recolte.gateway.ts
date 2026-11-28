import { token } from '../../../shared/di';
import type { DeclarationRecolte } from '../model/declaration-recolte';

/** Port d'accès aux lignes de DECLARATION_RECOLTE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DeclarationRecolteGateway {
  list(): Promise<DeclarationRecolte[]>;
  create(input: Record<string, unknown>): Promise<DeclarationRecolte>;
  update(id: string, input: Record<string, unknown>): Promise<DeclarationRecolte>;
  remove(id: string): Promise<void>;
}

export const declarationRecolteGateway = token<DeclarationRecolteGateway>("declaration-recolte");
