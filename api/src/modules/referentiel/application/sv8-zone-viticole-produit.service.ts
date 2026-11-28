import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { Sv8ZoneViticoleProduit } from '../domain/sv8-zone-viticole-produit';
import { Sv8ZoneViticoleProduitRepository } from './ports/sv8-zone-viticole-produit.repository';

/**
 * Cas d'usage de la ressource SV8_ZONE_VITICOLE_PRODUIT. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class Sv8ZoneViticoleProduitService {
  constructor(private readonly repository: Sv8ZoneViticoleProduitRepository) {}

  list(): Promise<Sv8ZoneViticoleProduit[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<Sv8ZoneViticoleProduit> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SV8_ZONE_VITICOLE_PRODUIT ${id} introuvable`);
    return row;
  }

  create(input: Partial<Sv8ZoneViticoleProduit>): Promise<Sv8ZoneViticoleProduit> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<Sv8ZoneViticoleProduit>): Promise<Sv8ZoneViticoleProduit> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SV8_ZONE_VITICOLE_PRODUIT ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SV8_ZONE_VITICOLE_PRODUIT ${id} introuvable`);
  }
}
