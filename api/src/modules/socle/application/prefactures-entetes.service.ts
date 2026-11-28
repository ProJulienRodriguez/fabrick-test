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
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fen_Principale/BTN_Correctifs.Clic/R1] Fen_Principale › Appliquer les correctifs : si SAI_VersionCorrectifs ~~ "" → le message « Pas de n° de version saisi! » est affiché
    // - [Gestion_Stocks/Recalcule_Stocks/R3] Fen_Principale › Appliquer les correctifs : si HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS) → le message « Suppression des lignes de stocks échouées, opération abandonnée [sErreur] » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);
  }
}
