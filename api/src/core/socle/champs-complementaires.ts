/*
 * Service « champs complémentaires » du socle (DEC-29), partie « tables qui en possèdent » : équivalent de
 * Fonctions_Internes.tListeTablePossedantChampComplementaire, lue par Composant_Champs_Complementaires.
 * Est_Table_Par_Campagne ([COM-R113] : colonne 1 nom de la table, colonne 3 « 1 » si gérée par campagne).
 * Le cœur fournit la liste seulement ; la règle qui la lit reste au module qui la traduit.
 * À reprendre : le remplissage de ce tableau n'est dans aucun document de l'espace (docs/origine, docs/specs) ;
 * aucune table n'est devinée. Liste vide en attendant l'export pilote : pour l'origine, une table absente de la
 * liste n'est pas gérée par campagne. Sens des autres colonnes (2, 4…) : non décrit, non repris.
 */

/** Une ligne de tListeTablePossedantChampComplementaire : colonnes 1 et 3, telles quelles (chaînes). */
export interface TablePossedantChampComplementaire {
  /** Colonne 1 : nom de la table (nom d'origine conservé, liens polymorphes, DEC-29). */
  table: string;
  /** Colonne 3 : « 1 » si la table est gérée par campagne. */
  parCampagne: string;
}

/** Port « champs complémentaires » : tables qui possèdent des champs complémentaires, dans l'ordre de la liste d'origine. */
export abstract class ChampsComplementairesPort {
  abstract tablesPossedantChampComplementaire(): Promise<TablePossedantChampComplementaire[]>;
}

/** Liste fournie à la construction (vide par défaut, contenu d'origine non fourni) ; sert aussi de doublure aux tests. */
export class ChampsComplementairesListe extends ChampsComplementairesPort {
  private readonly lignes: readonly TablePossedantChampComplementaire[];

  constructor(lignes: readonly TablePossedantChampComplementaire[] = []) {
    super();
    this.lignes = lignes.map((ligne) => ({ ...ligne }));
  }

  async tablesPossedantChampComplementaire(): Promise<TablePossedantChampComplementaire[]> {
    return this.lignes.map((ligne) => ({ ...ligne }));
  }
}
