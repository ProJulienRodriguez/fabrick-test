import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { GestionGroupesUtilisateurs } from '../domain/gestion-groupes-utilisateurs';
import { GestionGroupesUtilisateursRepository } from './ports/gestion-groupes-utilisateurs.repository';

/**
 * Cas d'usage de la ressource GESTION_GROUPES_UTILISATEURS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class GestionGroupesUtilisateursService {
  constructor(private readonly repository: GestionGroupesUtilisateursRepository) {}

  list(): Promise<GestionGroupesUtilisateurs[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<GestionGroupesUtilisateurs> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `GESTION_GROUPES_UTILISATEURS ${id} introuvable`);
    return row;
  }

  create(input: Partial<GestionGroupesUtilisateurs>): Promise<GestionGroupesUtilisateurs> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<GestionGroupesUtilisateurs>): Promise<GestionGroupesUtilisateurs> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `GESTION_GROUPES_UTILISATEURS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `GESTION_GROUPES_UTILISATEURS ${id} introuvable`);
  }
}
