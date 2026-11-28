import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { PartsLibelleMvt } from '../domain/parts-libelle-mvt';
import { PartsLibelleMvtRepository } from './ports/parts-libelle-mvt.repository';

/**
 * Cas d'usage de la ressource PARTS_LIBELLE_MVT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class PartsLibelleMvtService {
  constructor(private readonly repository: PartsLibelleMvtRepository) {}

  list(): Promise<PartsLibelleMvt[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<PartsLibelleMvt> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `PARTS_LIBELLE_MVT ${id} introuvable`);
    return row;
  }

  create(input: Partial<PartsLibelleMvt>): Promise<PartsLibelleMvt> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<PartsLibelleMvt>): Promise<PartsLibelleMvt> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `PARTS_LIBELLE_MVT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `PARTS_LIBELLE_MVT ${id} introuvable`);
  }
}
