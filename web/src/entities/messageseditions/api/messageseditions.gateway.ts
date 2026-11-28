import { token } from '../../../shared/di';
import type { Messageseditions } from '../model/messageseditions';

/** Port d'accès aux lignes de MESSAGESEDITIONS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface MessageseditionsGateway {
  list(): Promise<Messageseditions[]>;
  create(input: Record<string, unknown>): Promise<Messageseditions>;
  update(id: string, input: Record<string, unknown>): Promise<Messageseditions>;
  remove(id: string): Promise<void>;
}

export const messageseditionsGateway = token<MessageseditionsGateway>("messageseditions");
