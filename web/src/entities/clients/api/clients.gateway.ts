import { token } from '../../../shared/di';
import type { Clients } from '../model/clients';

/** Port d'accès aux lignes de CLIENTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ClientsGateway {
  list(): Promise<Clients[]>;
  create(input: Record<string, unknown>): Promise<Clients>;
  update(id: string, input: Record<string, unknown>): Promise<Clients>;
  remove(id: string): Promise<void>;
}

export const clientsGateway = token<ClientsGateway>("clients");
