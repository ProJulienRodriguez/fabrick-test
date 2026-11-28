import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysChampsComplementsDefinition } from '../domain/sys-champs-complements-definition';
import { SysChampsComplementsDefinitionRepository } from './ports/sys-champs-complements-definition.repository';

/**
 * Cas d'usage de la ressource SYS_CHAMPS_COMPLEMENTS_DEFINITION. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysChampsComplementsDefinitionService {
  constructor(private readonly repository: SysChampsComplementsDefinitionRepository) {}

  list(): Promise<SysChampsComplementsDefinition[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysChampsComplementsDefinition> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysChampsComplementsDefinition>): Promise<SysChampsComplementsDefinition> {
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysChampsComplementsDefinition>): Promise<SysChampsComplementsDefinition> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWD_Complements_Configuration/Valide_Enregistrement_Complements/R1] Fen_Complements › OK : si TableauInfo(:tComplement_Configuration_Modifies, tiNombreLignes) = 1 ET bConfirmationObtenue ET :tComplement_Configuration_Modifies[1][2] = "" → le message « Nom du champ complémentaire obligatoire » est affiché
    // - [Composant_Champs_Complementaires/Est_Table_Par_Campagne/R1] Fen_Complements › OK : si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire, tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
  }
}
