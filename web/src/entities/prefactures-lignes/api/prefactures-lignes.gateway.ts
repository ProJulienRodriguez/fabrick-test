import { token } from '../../../shared/di';
import type { PrefacturesLignes } from '../model/prefactures-lignes';

/** Port d'accès aux lignes de PREFACTURES_LIGNES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PrefacturesLignesGateway {
  list(): Promise<PrefacturesLignes[]>;
  create(input: Record<string, unknown>): Promise<PrefacturesLignes>;
  update(id: string, input: Record<string, unknown>): Promise<PrefacturesLignes>;
  remove(id: string): Promise<void>;
}

export const prefacturesLignesGateway = token<PrefacturesLignesGateway>("prefactures-lignes");
