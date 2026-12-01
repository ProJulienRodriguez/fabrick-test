import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { CompteursAlcool } from '../domain/compteurs-alcool';
import { CompteursAlcoolRepository } from './ports/compteurs-alcool.repository';

/**
 * Cas d'usage de la ressource COMPTEURS_ALCOOL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Règles d'origine relevées sur les écrans : l'index d'un compteur est mis à jour par la validation d'une
 * distillation ou d'une repasse (Valide_Compteur_Alcoolique), dans ValiderOperationService, après les
 * contrôles [COM-R74] à [COM-R85] et les règles de RAD_VALIDE (voir operations-entetes.service.ts).
 */
@Injectable()
export class CompteursAlcoolService {
  constructor(private readonly repository: CompteursAlcoolRepository) {}

  list(): Promise<CompteursAlcool[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<CompteursAlcool> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `COMPTEURS_ALCOOL ${id} introuvable`);
    return row;
  }

  create(input: Partial<CompteursAlcool>): Promise<CompteursAlcool> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<CompteursAlcool>): Promise<CompteursAlcool> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `COMPTEURS_ALCOOL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `COMPTEURS_ALCOOL ${id} introuvable`);
  }
}
