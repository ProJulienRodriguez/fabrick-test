import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { ModeleImportapportDetail } from '../domain/modele-importapport-detail';
import { ModeleImportapportDetailRepository } from './ports/modele-importapport-detail.repository';

/**
 * Cas d'usage de la ressource MODELE_IMPORTAPPORT_DETAIL. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class ModeleImportapportDetailService {
  constructor(private readonly repository: ModeleImportapportDetailRepository) {}

  list(): Promise<ModeleImportapportDetail[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<ModeleImportapportDetail> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
    return row;
  }

  create(input: Partial<ModeleImportapportDetail>): Promise<ModeleImportapportDetail> {
    // À reprendre : les contrôles de Fiche modèle d'importation apports (« Actualiser », docs/specs/
    // fiche_modele_importapport_entete.md l. 98-106 : valeur par défaut incorrecte, champ obligatoire, code OU CVI de
    // l'apporteur, poids brut / tare / net, numéro par défaut > 0) portent sur le modèle entier (en-tête
    // MODELE_IMPORTAPPORT_ENTETE, module referentiel, et tous ses détails, classe clMODELE_IMPORTAPPORT_ENTETE_BDD) et
    // non sur une ligne de détail : ils se traduiront avec l'enregistrement de la fiche complète (en-tête et détails),
    // qui exige la surface public/ du module referentiel (DEC-04).
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<ModeleImportapportDetail>): Promise<ModeleImportapportDetail> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `MODELE_IMPORTAPPORT_DETAIL ${id} introuvable`);
  }
}
