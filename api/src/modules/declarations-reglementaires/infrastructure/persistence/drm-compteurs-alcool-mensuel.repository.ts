import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { DrmCompteursAlcoolMensuel } from '../../domain/drm-compteurs-alcool-mensuel';
import type { DrmCompteursAlcoolMensuelRepository } from '../../application/ports/drm-compteurs-alcool-mensuel.repository';

/** Adaptateur PostgreSQL : table DRM_COMPTEURS_ALCOOL_MENSUEL de database/schema.sql. */
export class PgDrmCompteursAlcoolMensuelRepository extends PgRepository<DrmCompteursAlcoolMensuel> implements DrmCompteursAlcoolMensuelRepository {
  constructor() {
    super({
      table: "DRM_COMPTEURS_ALCOOL_MENSUEL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        IDCOMPTEURS_ALCOOL: colonne("IDCOMPTEURS_ALCOOL"),
        NUM_COMPTEUR: colonne("NUM_COMPTEUR"),
        AAAAMM: colonne("AAAAMM"),
        INDEX_VOLUME: colonne("INDEX_VOLUME"),
        INDEX_ALCOOL: colonne("INDEX_ALCOOL"),
      },
      // Pas de clé primaire dans schema.sql : lecture et création seulement.
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryDrmCompteursAlcoolMensuelRepository extends InMemoryRepository<DrmCompteursAlcoolMensuel> implements DrmCompteursAlcoolMensuelRepository {
  constructor() {
    super("id");
  }
}
