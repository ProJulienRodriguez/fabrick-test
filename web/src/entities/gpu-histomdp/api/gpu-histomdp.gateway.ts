import { token } from '../../../shared/di';
import type { GpuHistoMdp } from '../model/gpu-histomdp';

/** Port d'accès aux lignes de GPU_HistoMdp : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface GpuHistoMdpGateway {
  list(): Promise<GpuHistoMdp[]>;
  create(input: Record<string, unknown>): Promise<GpuHistoMdp>;
  update(id: string, input: Record<string, unknown>): Promise<GpuHistoMdp>;
  remove(id: string): Promise<void>;
}

export const gpuHistoMdpGateway = token<GpuHistoMdpGateway>("gpu-histomdp");
