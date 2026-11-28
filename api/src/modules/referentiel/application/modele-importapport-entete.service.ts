import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ModeleImportapportEntete } from '../domain/modele-importapport-entete';
import { ModeleImportapportEnteteRepository } from './ports/modele-importapport-entete.repository';

/**
 * Cas d'usage de la ressource MODELE_IMPORTAPPORT_ENTETE. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ModeleImportapportEnteteService {
  constructor(private readonly repository: ModeleImportapportEnteteRepository) {}

  list(): Promise<ModeleImportapportEntete[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ModeleImportapportEntete> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_ENTETE ${id} introuvable`);
    return row;
  }

  create(input: Partial<ModeleImportapportEntete>): Promise<ModeleImportapportEntete> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ModeleImportapportEntete>): Promise<ModeleImportapportEntete> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_ENTETE ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_ENTETE ${id} introuvable`);
  }
}
