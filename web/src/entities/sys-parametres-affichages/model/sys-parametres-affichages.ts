/** Table d'origine SYS_Parametres_Affichages : une ligne, telle que l'API la renvoie (/sys_parametres_affichages). */
export interface SysParametresAffichages {
  IDParametres_Affichages?: number;
  Code_Parametres_Affichages?: string;
  TableHF_Lie?: string;
  Utilisateurs?: string;
  Colonnes?: string;
  Tris?: string;
  Coeff_Hauteur_Ligne?: number;
  Couleurs?: string;
  Filtre?: string;
  Regroupement?: string;
}
