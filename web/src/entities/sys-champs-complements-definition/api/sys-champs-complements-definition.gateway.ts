import { token } from '../../../shared/di';
import type { SysChampsComplementsDefinition } from '../model/sys-champs-complements-definition';

/** Port d'accès aux lignes de SYS_CHAMPS_COMPLEMENTS_DEFINITION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysChampsComplementsDefinitionGateway {
  list(): Promise<SysChampsComplementsDefinition[]>;
  create(input: Record<string, unknown>): Promise<SysChampsComplementsDefinition>;
  update(id: string, input: Record<string, unknown>): Promise<SysChampsComplementsDefinition>;
  remove(id: string): Promise<void>;
  /**
   * Compléments › OK avec une table liée (CONTRAT-LOT.md, POST /sys_champs_complements_definition/:id/valider) :
   * [COM-R277] nom obligatoire, [COM-R113] ValeurMultiCampagne à faux pour une table gérée par campagne.
   */
  valider(id: string, tableHfLie: string, champs: Record<string, unknown>): Promise<SysChampsComplementsDefinition>;
  /**
   * Colonnes « champs complémentaires » d'une liste de fiches (CONTRAT-LOT.md,
   * GET /sys_champs_complements_definition/colonnes?table=<table>) : définitions de la table, sans les
   * « Zone libre… », triées par Complement_Numero.
   */
  colonnes(table: string): Promise<ColonneChampComplementaire[]>;
}

/** Colonne renvoyée par la lecture des colonnes : nom « COL_CC_<id> » et définition du champ. */
export interface ColonneChampComplementaire {
  nomColonne: string;
  definition: SysChampsComplementsDefinition;
}

export const sysChampsComplementsDefinitionGateway = token<SysChampsComplementsDefinitionGateway>("sys-champs-complements-definition");
