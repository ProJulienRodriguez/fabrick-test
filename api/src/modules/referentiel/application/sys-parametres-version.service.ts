import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresVersion } from '../domain/sys-parametres-version';
import { SysParametresVersionRepository } from './ports/sys-parametres-version.repository';

/**
 * Cas d'usage de la ressource SYS_Parametres_Version. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysParametresVersionService {
  constructor(private readonly repository: SysParametresVersionRepository) {}

  list(): Promise<SysParametresVersion[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresVersion> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Version ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresVersion>): Promise<SysParametresVersion> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresVersion>): Promise<SysParametresVersion> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Version ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Version ${id} introuvable`);
  }
}
