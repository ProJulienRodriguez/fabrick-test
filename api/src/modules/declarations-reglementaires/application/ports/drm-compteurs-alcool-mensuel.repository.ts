import { Repository } from '../../../../core/persistence/repository';
import type { DrmCompteursAlcoolMensuel } from '../../domain/drm-compteurs-alcool-mensuel';

/** Port de persistance des lignes de DRM_COMPTEURS_ALCOOL_MENSUEL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class DrmCompteursAlcoolMensuelRepository extends Repository<DrmCompteursAlcoolMensuel> {}
