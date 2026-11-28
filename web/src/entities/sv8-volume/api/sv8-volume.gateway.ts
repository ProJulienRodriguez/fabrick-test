import { token } from '../../../shared/di';
import type { Sv8Volume } from '../model/sv8-volume';

/** Port d'accès aux lignes de SV8_VOLUME : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Sv8VolumeGateway {
  list(): Promise<Sv8Volume[]>;
  create(input: Record<string, unknown>): Promise<Sv8Volume>;
  update(id: string, input: Record<string, unknown>): Promise<Sv8Volume>;
  remove(id: string): Promise<void>;
}

export const sv8VolumeGateway = token<Sv8VolumeGateway>("sv8-volume");
