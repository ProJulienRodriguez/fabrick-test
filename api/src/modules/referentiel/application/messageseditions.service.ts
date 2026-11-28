import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Messageseditions } from '../domain/messageseditions';
import { MessageseditionsRepository } from './ports/messageseditions.repository';

/**
 * Cas d'usage de la ressource MESSAGESEDITIONS. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class MessageseditionsService {
  constructor(private readonly repository: MessageseditionsRepository) {}

  list(): Promise<Messageseditions[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Messageseditions> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `MESSAGESEDITIONS ${id} introuvable`);
    return row;
  }

  create(input: Partial<Messageseditions>): Promise<Messageseditions> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Messageseditions>): Promise<Messageseditions> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `MESSAGESEDITIONS ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `MESSAGESEDITIONS ${id} introuvable`);
  }
}
