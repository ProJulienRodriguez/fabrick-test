import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresAffichagesPreFiltres } from '../domain/sys-parametres-affichages-pre-filtres';
import { SysParametresAffichagesPreFiltresRepository } from './ports/sys-parametres-affichages-pre-filtres.repository';

/**
 * Cas d'usage de la ressource SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysParametresAffichagesPreFiltresService {
  constructor(private readonly repository: SysParametresAffichagesPreFiltresRepository) {}

  list(): Promise<SysParametresAffichagesPreFiltres[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresAffichagesPreFiltres> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresAffichagesPreFiltres>): Promise<SysParametresAffichagesPreFiltres> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresAffichagesPreFiltres>): Promise<SysParametresAffichagesPreFiltres> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES ${id} introuvable`);
  }
}
