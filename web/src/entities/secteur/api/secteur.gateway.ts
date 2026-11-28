import { token } from '../../../shared/di';
import type { Secteur } from '../model/secteur';

/** Port d'accès aux lignes de SECTEUR : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SecteurGateway {
  list(): Promise<Secteur[]>;
  create(input: Record<string, unknown>): Promise<Secteur>;
  update(id: string, input: Record<string, unknown>): Promise<Secteur>;
  remove(id: string): Promise<void>;
}

export const secteurGateway = token<SecteurGateway>("secteur");
