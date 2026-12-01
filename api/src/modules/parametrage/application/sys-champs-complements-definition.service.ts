import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysChampsComplementsDefinition } from '../domain/sys-champs-complements-definition';
import { estTableParCampagne, valeurMultiCampagneEnregistree, verifierNomChampRenseigne } from '../domain/rules/champ-complementaire';
import { colonnesChampsComplementaires, type ColonneChampComplementaire } from '../domain/rules/colonnes-champs-complementaires';
import { SysChampsComplementsDefinitionRepository } from './ports/sys-champs-complements-definition.repository';
import { TablesChampsComplementairesPort } from './ports/tables-champs-complementaires.port';

/** Corps de POST /api/sys_champs_complements_definition/:id/valider (CONTRAT.md). */
export interface ValidationChampComplementaire {
  /** Paramètre sTableHF_Lie de Compléments (table passée par l'appelant) ; "" depuis le menu principal. */
  tableHfLie?: string;
  /** Valeurs saisies (tComplement_Configuration_Modifies). */
  champs: Partial<SysChampsComplementsDefinition>;
}

/**
 * Cas d'usage de la ressource SYS_CHAMPS_COMPLEMENTS_DEFINITION. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysChampsComplementsDefinitionService {
  constructor(
    private readonly repository: SysChampsComplementsDefinitionRepository,
    private readonly tablesChampsComplementaires: TablesChampsComplementairesPort,
  ) {}

  list(): Promise<SysChampsComplementsDefinition[]> {
    return this.repository.findAll();
  }

  /**
   * Liste des fiches avec champs complémentaires (Compléments, Compléments) :
   * colonnes des champs complémentaires de la table (Renvoyer_Liste_Champs_Complementaires, DonneNomColonne).
   * Les valeurs (SYS_CHAMPS_COMPLEMENTS_VALEURS, RemplirTabAssoCC) et les fiches de la table appelante ne sont
   * pas des tables du lot : voir CONTRAT.md.
   */
  async colonnes(table: string): Promise<ColonneChampComplementaire[]> {
    return colonnesChampsComplementaires(table, await this.repository.findAll());
  }

  async get(id: string): Promise<SysChampsComplementsDefinition> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysChampsComplementsDefinition>): Promise<SysChampsComplementsDefinition> {
    return this.repository.create(input);
  }

  /** Compléments › OK ouvert sans table liée (sTableHF_Lie = "", ouverture depuis le menu principal). */
  update(id: string, input: Partial<SysChampsComplementsDefinition>): Promise<SysChampsComplementsDefinition> {
    return this.enregistrer(id, input, '');
  }

  /** Compléments › OK avec la table liée transmise par l'appelant (sTableHF_Lie). */
  valider(id: string, demande: ValidationChampComplementaire): Promise<SysChampsComplementsDefinition> {
    return this.enregistrer(id, demande.champs, demande.tableHfLie ?? '');
  }

  /**
   * Valide_Enregistrement_Complements (docs/origine/procedures-2.md l. 829-916), appelée par Compléments › OK
   * avec bDemandeConfirmation = faux (bConfirmationObtenue vrai d'emblée) : l'appel de l'API est l'enregistrement
   * confirmé. Depuis la fermeture ou le changement de ligne, l'origine demande d'abord « Confirmez vous
   * l'enregistrement du  champ complémentaire modifié ? » : question posée par l'interface avant l'appel ; « Non »
   * n'appelle pas l'API.
   *
   * Règles d'origine :
   * - [COM-R277] Compléments › OK : si TableauInfo(:tComplement_Configuration_Modifies, tiNombreLignes) = 1 ET
   *   bConfirmationObtenue ET :tComplement_Configuration_Modifies[1][2] = "" → le message « Nom du champ
   *   complémentaire obligatoire » est affiché. Contrôlé avant la lecture de l'enregistrement, comme à l'origine ;
   *   un nom non transmis vaut celui de l'enregistrement (la ligne modifiée contient toutes les valeurs).
   * - [COM-R113] Compléments › OK : si PAS (TableauCherche(Fonctions_Internes.tListeTablePossedantChampComplementaire,
   *   tcLinéairePremier, 1, sTable) > 0) → `Est_Table_Par_Campagne` renvoie Faux. Appelant : « si
   *   Est_Table_Par_Campagne(:sTableHF_Lie) ALORS ValeurMultiCampagne = faux » avant HModifie. Liste lue par le port
   *   TablesChampsComplementairesPort (provisoire, demandé au lead back).
   */
  private async enregistrer(
    id: string,
    input: Partial<SysChampsComplementsDefinition>,
    tableHfLie: string,
  ): Promise<SysChampsComplementsDefinition> {
    // [COM-R277] nom saisi
    if (input.Nom_Champ !== undefined) verifierNomChampRenseigne(input.Nom_Champ);
    const existante = await this.repository.findOne(id);
    if (!existante) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
    // [COM-R277] nom non transmis : celui de l'enregistrement
    if (input.Nom_Champ === undefined) verifierNomChampRenseigne(existante.Nom_Champ);

    // [COM-R113]
    const parCampagne = estTableParCampagne(tableHfLie, await this.tablesChampsComplementaires.tables());
    const ecriture: Partial<SysChampsComplementsDefinition> = parCampagne
      ? { ...input, ValeurMultiCampagne: valeurMultiCampagneEnregistree(input.ValeurMultiCampagne, true) as boolean }
      : input;

    const row = await this.repository.update(id, ecriture);
    if (!row) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_CHAMPS_COMPLEMENTS_DEFINITION ${id} introuvable`);
  }
}
