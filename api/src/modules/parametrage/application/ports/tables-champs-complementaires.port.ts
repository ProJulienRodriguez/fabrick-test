import type { TableAChampsComplementaires } from '../../domain/rules/champ-complementaire';

/**
 * Liste des tables qui possèdent des champs complémentaires (Fonctions_Internes.tListeTablePossedantChampComplementaire),
 * lue par Est_Table_Par_Campagne ([COM-R113]).
 *
 * Fourni par le service « champs complémentaires » du socle (DEC-29, core/socle/champs-complementaires) au travers
 * de l'adaptateur TablesChampsComplementairesDuSocle ; doublure des tests : TablesChampsComplementairesEnMemoire.
 */
export abstract class TablesChampsComplementairesPort {
  abstract tables(): Promise<TableAChampsComplementaires[]>;
}
