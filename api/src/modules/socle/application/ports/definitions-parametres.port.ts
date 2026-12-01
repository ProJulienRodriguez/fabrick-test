/**
 * Est_Parametre_Valide (Composant_Parametres) : (Famille, Clef) figure-t-il dans SYS_PARAMS_DEFINITIONS ?
 * Provisoire : le port « paramètres » du cœur (ParametresPort) ne distingue pas « non défini » de
 * « sans valeur » ; demandé au lead back (rapport du lot L0). À retirer quand le cœur le fournira.
 */
export abstract class DefinitionsParametresPort {
  abstract estDefini(famille: string, clef: string): Promise<boolean>;
}
