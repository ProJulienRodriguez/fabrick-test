import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { EmailEditon } from '../domain/email-editon';
import { EmailEditonRepository } from './ports/email-editon.repository';

/**
 * Cas d'usage de la ressource EMAIL_EDITON. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class EmailEditonService {
  constructor(private readonly repository: EmailEditonRepository) {}

  list(): Promise<EmailEditon[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<EmailEditon> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
    return row;
  }

  create(input: Partial<EmailEditon>): Promise<EmailEditon> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [FEN_RedactionEMail/ControleSaisie/R1] FEN_RedactionEMail › Valider : si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB) → `controleSaisie` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<EmailEditon>): Promise<EmailEditon> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [FEN_RedactionEMail/ControleSaisie/R1] FEN_RedactionEMail › Valider : si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB) → `controleSaisie` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `EMAIL_EDITON ${id} introuvable`);
  }
}
