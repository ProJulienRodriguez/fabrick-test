import { Module } from '@nestjs/common';
import { RegistreComptesPort } from '../../core/securite/amorcage-comptes-recette';
import { hasDatabase } from '../../core/persistence/database';
import { FOURNISSEURS_DU_SOCLE } from '../../core/socle/fournisseurs';
import { ParametresPort } from '../../core/socle/ports-du-socle';
import { ConnexionService } from './application/connexion.service';
import { GpuHistoMdpService } from './application/gpu-histomdp.service';
import { ParametreDeSessionService } from './application/parametre-de-session.service';
import { ComptesPort } from './application/ports/comptes.port';
import { GpuHistoMdpRepository } from './application/ports/gpu-histomdp.repository';
import { ParametresDeSessionPort } from './application/ports/parametres-de-session.port';
import { REGLAGES_CONNEXION, REGLAGES_CONNEXION_EXPLOITATION } from './application/reglages-connexion';
import { AmorcageComptesRecette, ComptesEnMemoire } from './infrastructure/comptes-en-memoire';
import { ParametresDuSocle } from './infrastructure/parametres-du-socle';
import { InMemoryGpuHistoMdpRepository, PgGpuHistoMdpRepository } from './infrastructure/persistence/gpu-histomdp.repository';
import { ConnexionController } from './presentation/http/connexion.controller';
import { GpuHistoMdpController } from './presentation/http/gpu-histomdp.controller';
import { ParametresController } from './presentation/http/parametres.controller';
import { ConnexionGateway } from './public';

/** Une seule instance des comptes pour le module : registre de l'amorçage et port de la connexion. */
const comptes = new ComptesEnMemoire();

/**
 * L19 — Connexion.
 * Écrans d'origine : Connexion, Génération du mot de passe utilisateur, Modification mot de passe administrateur, Liste des utilisateurs connéctés, Connexion, Identification.
 */
@Module({
  // ConnexionController avant GpuHistoMdpController : GET /gpu_histomdp/expiration avant GET /gpu_histomdp/:id.
  controllers: [ConnexionController, GpuHistoMdpController, ParametresController],
  providers: [
    ...FOURNISSEURS_DU_SOCLE,
    GpuHistoMdpService,
    ConnexionService,
    ParametreDeSessionService,
    ConnexionGateway,
    AmorcageComptesRecette,
    { provide: REGLAGES_CONNEXION, useValue: REGLAGES_CONNEXION_EXPLOITATION },
    // À reprendre : adaptateur sur la table des comptes (DEC-18) quand elle sera dans schema.sql.
    { provide: ComptesPort, useValue: comptes },
    { provide: RegistreComptesPort, useValue: comptes },
    { provide: ParametresDeSessionPort, useFactory: (parametres: ParametresPort) => new ParametresDuSocle(parametres), inject: [ParametresPort] },
    {
      provide: GpuHistoMdpRepository,
      // Base (database/schema.sql) si DATABASE_URL est défini, en mémoire sinon.
      useFactory: (): GpuHistoMdpRepository => (hasDatabase() ? new PgGpuHistoMdpRepository() : new InMemoryGpuHistoMdpRepository()),
    }
  ],
  // Surface publique (public/) : lecture d'un paramètre selon la session, pour les autres modules.
  exports: [ConnexionGateway],
})
export class ConnexionModule {}
