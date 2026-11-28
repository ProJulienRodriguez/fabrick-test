import { token } from '../../../shared/di';
import type { ModeReglement } from '../model/mode-reglement';

/** Port d'accès aux lignes de MODE_REGLEMENT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ModeReglementGateway {
  list(): Promise<ModeReglement[]>;
  create(input: Record<string, unknown>): Promise<ModeReglement>;
  update(id: string, input: Record<string, unknown>): Promise<ModeReglement>;
  remove(id: string): Promise<void>;
}

export const modeReglementGateway = token<ModeReglementGateway>("mode-reglement");
