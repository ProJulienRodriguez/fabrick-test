import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { TypeApporteur } from '../domain/type-apporteur';
import { TypeApporteurRepository } from './ports/type-apporteur.repository';

/**
 * Cas d'usage de la ressource TYPE_APPORTEUR. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class TypeApporteurService {
  constructor(private readonly repository: TypeApporteurRepository) {}

  list(): Promise<TypeApporteur[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<TypeApporteur> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `TYPE_APPORTEUR ${id} introuvable`);
    return row;
  }

  create(input: Partial<TypeApporteur>): Promise<TypeApporteur> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<TypeApporteur>): Promise<TypeApporteur> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `TYPE_APPORTEUR ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `TYPE_APPORTEUR ${id} introuvable`);
  }
}
