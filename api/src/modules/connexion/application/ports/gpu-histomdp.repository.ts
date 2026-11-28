import { Repository } from '../../../../core/persistence/repository';
import type { GpuHistoMdp } from '../../domain/gpu-histomdp';

/** Port de persistance des lignes de GPU_HistoMdp : implémenté par l'infrastructure, injecté dans le service. */
export abstract class GpuHistoMdpRepository extends Repository<GpuHistoMdp> {}
