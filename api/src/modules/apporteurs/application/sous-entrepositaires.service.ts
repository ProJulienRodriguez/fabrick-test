import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Lecture, Page } from '../../../core/persistence/lecture';
import type { SousEntrepositaires } from '../domain/sous-entrepositaires';
import { exigerConfirmationSupprimerSousEntrepositaire } from '../domain/rules/confirmations-suppression';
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

  /** Liste filtrée et paginée (Fiche site apporteur.MAJ_SOUS_ENTREPOSITAIRES : filtre IDSITES_DISTILLERIES). */
  page(lecture: Lecture): Promise<Page<SousEntrepositaires>> {
    return this.repository.findPage(lecture);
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

  /** Suppression générique d'openapi.json, sans question (comme au lot L1) : la fiche site supprime par `supprimer`. */
  async remove(id: string): Promise<void> {
    // Règle traduite (domain/rules/confirmations-suppression.ts), appelée par supprimer :
    // - [APP2-R50] Fiche site apporteur › Enlever : si OuiNon("Supprimer ce sous entrepositaire ?") <> Oui → le message « Supprimer ce sous entrepositaire ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SOUS_ENTREPOSITAIRES ${id} introuvable`);
  }

  /** Suppression d'un sous-entrepositaire : introuvable (404), puis question [APP2-R50] tant que `confirme` est faux (409). */
  async supprimer(id: string, confirme: boolean): Promise<void> {
    await this.get(id);
    exigerConfirmationSupprimerSousEntrepositaire(confirme);
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SOUS_ENTREPOSITAIRES ${id} introuvable`);
  }
}
