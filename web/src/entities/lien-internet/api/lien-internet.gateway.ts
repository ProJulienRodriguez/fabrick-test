import { token } from '../../../shared/di';
import type { LienInternet } from '../model/lien-internet';

/** Port d'accès aux lignes de LIEN_INTERNET : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface LienInternetGateway {
  list(): Promise<LienInternet[]>;
  create(input: Record<string, unknown>): Promise<LienInternet>;
  update(id: string, input: Record<string, unknown>): Promise<LienInternet>;
  remove(id: string): Promise<void>;
}

export const lienInternetGateway = token<LienInternetGateway>("lien-internet");
