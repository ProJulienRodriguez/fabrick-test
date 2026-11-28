import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SitesDistilleries } from '../domain/sites-distilleries';
import { SitesDistilleriesRepository } from './ports/sites-distilleries.repository';

/**
 * Cas d'usage de la ressource SITES_DISTILLERIES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SitesDistilleriesService {
  constructor(private readonly repository: SitesDistilleriesRepository) {}

  list(): Promise<SitesDistilleries[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SitesDistilleries> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SITES_DISTILLERIES ${id} introuvable`);
    return row;
  }

  create(input: Partial<SitesDistilleries>): Promise<SitesDistilleries> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SitesDistilleries>): Promise<SitesDistilleries> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SITES_DISTILLERIES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SITES_DISTILLERIES ${id} introuvable`);
  }
}
