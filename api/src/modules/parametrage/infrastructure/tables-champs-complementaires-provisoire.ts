import { ChampsComplementairesPort } from '../../../core/socle/champs-complementaires';
import type { TableAChampsComplementaires } from '../domain/rules/champ-complementaire';
import { TablesChampsComplementairesPort } from '../application/ports/tables-champs-complementaires.port';

/**
 * Adaptateur vers le service « champs complémentaires » du socle (DEC-29, core/socle/champs-complementaires) :
 * Fonctions_Internes.tListeTablePossedantChampComplementaire, colonnes 1 et 3, dans l'ordre d'origine ([COM-R113]).
 * Le contenu de la liste n'est dans aucun document de l'espace : le socle la rend vide en attendant l'export pilote
 * (Est_Table_Par_Campagne renvoie alors Faux pour toute table, comme l'origine pour une table absente).
 */
export class TablesChampsComplementairesDuSocle extends TablesChampsComplementairesPort {
  constructor(private readonly socle: ChampsComplementairesPort) {
    super();
  }

  async tables(): Promise<TableAChampsComplementaires[]> {
    const lignes = await this.socle.tablesPossedantChampComplementaire();
    return lignes.map((ligne) => ({ table: ligne.table, parCampagne: ligne.parCampagne }));
  }
}

/** Doublure des tests : liste fournie à la construction. */
export class TablesChampsComplementairesEnMemoire extends TablesChampsComplementairesPort {
  constructor(private readonly liste: readonly TableAChampsComplementaires[]) {
    super();
  }

  async tables(): Promise<TableAChampsComplementaires[]> {
    return [...this.liste];
  }
}
