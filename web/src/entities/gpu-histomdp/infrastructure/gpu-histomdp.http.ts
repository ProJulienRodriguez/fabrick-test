import { http } from '../../../shared/api';
import type { GpuHistoMdp } from '../model/gpu-histomdp';
import type { GpuHistoMdpGateway } from '../api/gpu-histomdp.gateway';

/** Adaptateur HTTP du port : ressource /gpu_histomdp de l'API. */
export const gpuHistoMdpHttp: GpuHistoMdpGateway = {
  list: () => http.get<GpuHistoMdp[]>("/gpu_histomdp"),
  create: (input) => http.post<GpuHistoMdp>("/gpu_histomdp", input),
  update: (id, input) => http.put<GpuHistoMdp>(`/gpu_histomdp/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/gpu_histomdp/${encodeURIComponent(id)}`),
};
