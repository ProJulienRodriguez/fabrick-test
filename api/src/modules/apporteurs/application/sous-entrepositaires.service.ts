import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SousEntrepositaires } from '../domain/sous-entrepositaires';
import { SousEntrepositairesRepository } from './ports/sous-entrepositaires.repository';

/**
 * Cas d'usage de la ressource SOUS_ENTREPOSITAIRES. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SousEntrepositairesService {
  constructor(private readonly repository: SousEntrepositairesRepository) {}

  list(): Promise<SousEntrepositaires[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SousEntrepositaires> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SOUS_ENTREPOSITAIRES ${id} introuvable`);
    return row;
  }

  create(input: Partial<SousEntrepositaires>): Promise<SousEntrepositaires> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SousEntrepositaires>): Promise<SousEntrepositaires> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SOUS_ENTREPOSITAIRES ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [Fiche_SITES_DISTILLERIES/Supprimer_Selection/R1] Fiche_SITES_DISTILLERIES › Enlever : si OuiNon("Supprimer ce sous entrepositaire ?") <> Oui → le message « Supprimer ce sous entrepositaire ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SOUS_ENTREPOSITAIRES ${id} introuvable`);
  }
}
