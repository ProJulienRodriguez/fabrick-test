import { Module } from '@nestjs/common';
import { hasDatabase } from '../../core/persistence/database';
import { GpuHistoMdpService } from './application/gpu-histomdp.service';
import { GpuHistoMdpRepository } from './application/ports/gpu-histomdp.repository';
import { InMemoryGpuHistoMdpRepository, PgGpuHistoMdpRepository } from './infrastructure/persistence/gpu-histomdp.repository';
import { GpuHistoMdpController } from './presentation/http/gpu-histomdp.controller';

/**
 * L19 — Connexion.
 * Écrans d'origine : FEN_GPU_WD_Login, Fen_Generation_MDP_Utilisateur, Fen_Modif_MDP_DPO, Secu_Connexion, Fen_FicheConnexion, FEN_LogIn.
 */
@Module({
  controllers: [GpuHistoMdpController],
  providers: [
    GpuHistoMdpService,
    {
      provide: GpuHistoMdpRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): GpuHistoMdpRepository => (hasDatabase() ? new PgGpuHistoMdpRepository() : new InMemoryGpuHistoMdpRepository()),
    }
  ],
})
export class ConnexionModule {}
