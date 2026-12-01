import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PrefacturesEntetes } from '../domain/prefactures-entetes';
import { PrefacturesEntetesRepository } from './ports/prefactures-entetes.repository';

/**
 * Cas d'usage de la ressource PREFACTURES_ENTETES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PrefacturesEntetesService {
  constructor(private readonly repository: PrefacturesEntetesRepository) {}

  list(): Promise<PrefacturesEntetes[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PrefacturesEntetes> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);
    return row;
  }

  create(input: Partial<PrefacturesEntetes>): Promise<PrefacturesEntetes> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PrefacturesEntetes>): Promise<PrefacturesEntetes> {
    // Règles d'origine relevées sur les écrans :
    // - [SOC-R3] Ecran Principal › Appliquer les correctifs : si A partir de la version ~~ "" → le message « Pas de n° de version saisi! » est affiché
    // - [COM-R108] Ecran Principal › Appliquer les correctifs : si HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS) → le message « Suppression des lignes de stocks échouées, opération abandonnée [sErreur] » est affiché
    //   À reprendre : correctifs de version de la base WinDev (Correctifs.Corrections_sur_version), remplacés par le
    //   déploiement et la reprise (DEC-25, DEC-14) ; écart proposé au rapport. [COM-R108] relève du recalcul des
    //   stocks, lot propriétaire de STOCKS_PRODUITS (L3, DEC-32). Voir pays.service.ts.
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);
  }
}
