import { token } from '../../../shared/di';
import type { FicheDeVersion } from '../model/fiche-de-version';
import type { PiecesJointes } from '../model/pieces-jointes';

/** Port d'accès aux lignes de Pieces_Jointes : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PiecesJointesGateway {
  list(): Promise<PiecesJointes[]>;
  create(input: Record<string, unknown>): Promise<PiecesJointes>;
  update(id: string, input: Record<string, unknown>): Promise<PiecesJointes>;
  remove(id: string): Promise<void>;
  /**
   * Fiches de version logiciel publiées par l'API (Fiches de version logiciel, ChargeFICFVL).
   * Rangé ici faute de pouvoir brancher un port propre dans app/ (hors du lot) : à séparer par le lead front.
   */
  fichesDeVersion(): Promise<FicheDeVersion[]>;
}

export const piecesJointesGateway = token<PiecesJointesGateway>("pieces-jointes");
