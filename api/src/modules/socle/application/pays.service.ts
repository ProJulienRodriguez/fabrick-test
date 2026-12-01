import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Pays } from '../domain/pays';
import { PaysRepository } from './ports/pays.repository';

/**
 * Cas d'usage de la ressource PAYS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PaysService {
  constructor(private readonly repository: PaysRepository) {}

  list(): Promise<Pays[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Pays> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PAYS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Pays>): Promise<Pays> {
    // Règles d'origine relevées sur les écrans :
    // - [SOC-R3] Ecran Principal › Appliquer les correctifs : si A partir de la version ~~ "" → le message « Pas de n° de version saisi! » est affiché
    // - [COM-R108] Ecran Principal › Appliquer les correctifs : si HExécuteRequête(Req_Constate_Dernier_Inventaire) ET HExécuteRequête(Req_Mouvement_Depuis_Dernier_Inventaire) ET HExécuteRequête(Req_Stock_AU) ET PAS HSupprimeTout(STOCKS_PRODUITS) → le message « Suppression des lignes de stocks échouées, opération abandonnée [sErreur] » est affiché
    //   À reprendre : « Appliquer les correctifs » (Appliquer les correctifs → Correctifs.Corrections_sur_version) rejoue les
    //   scripts de mise à niveau de la base WinDev selon la version (création des PAYS, MAJ_STOCK_ALCOOL_PUISSANCE,
    //   MAJ_TITRE_PREFACTURES_ENTETES…) : mise à jour du logiciel remplacée par le déploiement et la reprise
    //   (DEC-25, DEC-14) ; écart proposé au rapport. [COM-R108] est une règle de Gestion_Stocks.Recalcule_Stocks,
    //   traitement du lot propriétaire de STOCKS_PRODUITS (L3, DEC-32).
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Pays>): Promise<Pays> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PAYS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PAYS ${id} introuvable`);
  }
}
