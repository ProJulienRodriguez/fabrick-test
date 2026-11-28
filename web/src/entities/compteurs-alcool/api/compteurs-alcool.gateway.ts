import { token } from '../../../shared/di';
import type { CompteursAlcool } from '../model/compteurs-alcool';

/** Port d'accès aux lignes de COMPTEURS_ALCOOL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface CompteursAlcoolGateway {
  list(): Promise<CompteursAlcool[]>;
  create(input: Record<string, unknown>): Promise<CompteursAlcool>;
  update(id: string, input: Record<string, unknown>): Promise<CompteursAlcool>;
  remove(id: string): Promise<void>;
}

export const compteursAlcoolGateway = token<CompteursAlcoolGateway>("compteurs-alcool");
