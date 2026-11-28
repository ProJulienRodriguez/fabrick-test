import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { LienInternet } from '../domain/lien-internet';
import { LienInternetRepository } from './ports/lien-internet.repository';

/**
 * Cas d'usage de la ressource LIEN_INTERNET. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class LienInternetService {
  constructor(private readonly repository: LienInternetRepository) {}

  list(): Promise<LienInternet[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<LienInternet> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `LIEN_INTERNET ${id} introuvable`);
    return row;
  }

  create(input: Partial<LienInternet>): Promise<LienInternet> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<LienInternet>): Promise<LienInternet> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `LIEN_INTERNET ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `LIEN_INTERNET ${id} introuvable`);
  }
}
