/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { GpuHistoMdp } from './model/gpu-histomdp';
export { gpuHistoMdpGateway, type GpuHistoMdpGateway } from './api/gpu-histomdp.gateway';
