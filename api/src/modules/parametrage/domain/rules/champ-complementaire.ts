import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Compléments › OK (Compléments) : WCP2_CWD_Complements_Configuration.Valide_Enregistrement_Complements
 * et Composant_Champs_Complementaires.Est_Table_Par_Campagne (docs/origine/procedures-2.md l. 829-916 et
 * l. 1961-1996). Règles pures : aucune lecture, la liste des tables est reçue en paramètre.
 */

/** Message d'origine de [COM-R277], mot pour mot (Info). */
export const MESSAGE_NOM_CHAMP_OBLIGATOIRE = 'Nom du champ complémentaire obligatoire';

/**
 * Une ligne de Fonctions_Internes.tListeTablePossedantChampComplementaire : colonne 1 (nom de la table)
 * et colonne 3 (« 1 » si la table est gérée par campagne). Les autres colonnes ne servent pas ici.
 */
export interface TableAChampsComplementaires {
  /** Colonne 1 : nom de la table (cherché par TableauCherche, tcLinéairePremier). */
  table: string;
  /** Colonne 3 : comparée à « 1 ». */
  parCampagne: string;
}

/**
 * [COM-R277] si TableauInfo(:tComplement_Configuration_Modifies, tiNombreLignes) = 1 ET bConfirmationObtenue
 * ET :tComplement_Configuration_Modifies[1][2] = "" → « Nom du champ complémentaire obligatoire » (RENVOYER Faux).
 * La colonne 2 du tableau est le nom du champ. Comparaison exacte avec "" (aucun SansEspace à l'origine).
 * Une ligne modifiée et une confirmation obtenue : c'est l'appel d'enregistrement lui-même (voir le service).
 */
export function verifierNomChampRenseigne(nomChamp: unknown): void {
  const nom = nomChamp === null || nomChamp === undefined ? '' : String(nomChamp);
  if (nom === '') throw new BusinessError('invalid', MESSAGE_NOM_CHAMP_OBLIGATOIRE);
}

/**
 * [COM-R113] Est_Table_Par_Campagne(sTable) : nIndice = TableauCherche(liste, tcLinéairePremier, 1, sTable) ;
 * si nIndice > 0, renvoie (liste[nIndice][3] = "1") ; sinon (table absente de la liste) renvoie Faux.
 * Première ligne dont la colonne 1 vaut exactement sTable (recherche linéaire, première occurrence).
 */
export function estTableParCampagne(table: string, liste: readonly TableAChampsComplementaires[]): boolean {
  const ligne = liste.find((candidate) => candidate.table === table);
  return ligne !== undefined && ligne.parCampagne === '1';
}

/**
 * Valide_Enregistrement_Complements (l. 895-897) : « si Est_Table_Par_Campagne(:sTableHF_Lie) ALORS
 * SYS_CHAMPS_COMPLEMENTS_DEFINITION.ValeurMultiCampagne = faux », après la recopie des valeurs saisies ([COM-R113]).
 * Sinon la valeur saisie est gardée telle quelle.
 */
export function valeurMultiCampagneEnregistree<T>(valeurSaisie: T, tableParCampagne: boolean): T | false {
  return tableParCampagne ? false : valeurSaisie;
}
