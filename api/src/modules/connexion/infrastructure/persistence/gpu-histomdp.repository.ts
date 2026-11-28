import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { GpuHistoMdp } from '../../domain/gpu-histomdp';
import type { GpuHistoMdpRepository } from '../../application/ports/gpu-histomdp.repository';

/** Adaptateur PostgreSQL : table GPU_HistoMdp de database/schema.sql. */
export class PgGpuHistoMdpRepository extends PgRepository<GpuHistoMdp> implements GpuHistoMdpRepository {
  constructor() {
    super({
      table: "GPU_HistoMdp",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDGPU_HistoMdp: colonne("IDGPU_HistoMdp"),
        Login: colonne("Login"),
        Date_Maj: colonne("Date_Maj"),
        MotPasse1: colonne("MotPasse1"),
        MotPasse2: colonne("MotPasse2"),
        MotPasse3: colonne("MotPasse3"),
      },
      key: { property: "IDGPU_HistoMdp", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryGpuHistoMdpRepository extends InMemoryRepository<GpuHistoMdp> implements GpuHistoMdpRepository {
  constructor() {
    super("IDGPU_HistoMdp");
  }
}
