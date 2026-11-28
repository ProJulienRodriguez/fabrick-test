import { token } from '../../../shared/di';
import type { PrefacturesTvaDetail } from '../model/prefactures-tva-detail';

/** Port d'accès aux lignes de PREFACTURES_TVA_DETAIL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PrefacturesTvaDetailGateway {
  list(): Promise<PrefacturesTvaDetail[]>;
  create(input: Record<string, unknown>): Promise<PrefacturesTvaDetail>;
  update(id: string, input: Record<string, unknown>): Promise<PrefacturesTvaDetail>;
  remove(id: string): Promise<void>;
}

export const prefacturesTvaDetailGateway = token<PrefacturesTvaDetailGateway>("prefactures-tva-detail");
