import { token } from '../../../shared/di';
import type { PiecesJointes } from '../model/pieces-jointes';

/** Port d'accès aux lignes de Pieces_Jointes : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PiecesJointesGateway {
  list(): Promise<PiecesJointes[]>;
  create(input: Record<string, unknown>): Promise<PiecesJointes>;
  update(id: string, input: Record<string, unknown>): Promise<PiecesJointes>;
  remove(id: string): Promise<void>;
}

export const piecesJointesGateway = token<PiecesJointesGateway>("pieces-jointes");
