/*
 * Listes de l'opération de vente (module « Opérations de cave »).
 *
 * - Parcours : valeurs fixes de `Combos.Charge_Combo_Parcours` (docs/origine/procedures-2.md l. 492-494),
 *   code enregistré dans `OPERATIONS_ENTETES.PARCOURS`.
 * - Types de sortie et de régie : tables mémoire `tTab_TypeSortie` et `tTab_TypeRegie` (lignes nId, sCode,
 *   sLibelle) et constantes `nTYPE_SORTIE_Vente`, `nTypeRegie_*`.
 *   Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. Valeurs fixées par le référent
 *   faute de source ; le back du lot L2 doit reprendre les mêmes constantes. 0 signifie « non saisi »
 *   ([COM-R105], [COM-R106]) : aucun identifiant n'y vaut 0.
 */

/** Une valeur proposée par une liste : identifiant (ou code) et libellé affiché. */
export interface ChoixListe {
  valeur: string;
  libelle: string;
}

/** Ligne d'une table mémoire de l'origine. */
export interface LigneTableMemoire {
  nId: number;
  sCode: string;
  sLibelle: string;
}

/** Parcours (`Charge_Combo_Parcours`) ; la ligne « aucun » de l'origine est la valeur vide de la liste. */
export const PARCOURS: readonly ChoixListe[] = [
  { valeur: '1', libelle: 'Transport Maritime' },
  { valeur: '12', libelle: 'Wagon sur Navire' },
  { valeur: '16', libelle: 'Véhicule routier sur Navire' },
  { valeur: '17', libelle: 'Remorque ou semi-remorque sur Navire' },
  { valeur: '18', libelle: 'Péniche sur Navire' },
  { valeur: '2', libelle: 'Transport par chemin de fer' },
  { valeur: '23', libelle: 'Véhicule routier sur wagon' },
  { valeur: '3', libelle: 'Transport par la Route' },
  { valeur: '4', libelle: 'Transport Aérien' },
  { valeur: '5', libelle: 'Envoi Postal' },
  { valeur: '7', libelle: 'Transport par installation fixe' },
  { valeur: '8', libelle: 'Transport par navigation intérieure' },
  { valeur: '9', libelle: 'Propulsion propre' },
];

/** Type de sortie « vente » (`nTYPE_SORTIE_Vente`). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TYPE_SORTIE_VENTE = 1;

/** Types de sortie (`tTab_TypeSortie`). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TABLE_TYPES_SORTIE: readonly LigneTableMemoire[] = [{ nId: TYPE_SORTIE_VENTE, sCode: 'VENTE', sLibelle: 'Vente' }];

/** Constantes `nTypeRegie_*`. Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TYPE_REGIE_DAE_CARBURATION = 1;
export const TYPE_REGIE_DAE_SORTIE_BOUCHE = 2;
export const TYPE_REGIE_DSAE = 3;
export const TYPE_REGIE_DEMI_TARIF = 4;
export const TYPE_REGIE_LAISSEZ_PASSER = 5;

/** Types de régie (`tTab_TypeRegie`). Hypothèse provisoire (registre) : à remplacer par Tables_Memoires.wdg. */
export const TABLE_TYPES_REGIE: readonly LigneTableMemoire[] = [
  { nId: TYPE_REGIE_DAE_CARBURATION, sCode: 'DAE_CARBURATION', sLibelle: 'DAE carburation' },
  { nId: TYPE_REGIE_DAE_SORTIE_BOUCHE, sCode: 'DAE_SORTIE_BOUCHE', sLibelle: 'DAE sortie bouche' },
  { nId: TYPE_REGIE_DSAE, sCode: 'DSAE', sLibelle: 'DSAE' },
  { nId: TYPE_REGIE_DEMI_TARIF, sCode: 'DEMI_TARIF', sLibelle: 'Demi-tarif' },
  { nId: TYPE_REGIE_LAISSEZ_PASSER, sCode: 'LAISSEZ_PASSER', sLibelle: 'Laissez-passer' },
];

/** Liste « Type de sortie » (`Charge_Combo_Sur_Table_Memoire(IDTYPE_SORTIE, tTab_TypeSortie)`). */
export const TYPES_SORTIE: readonly ChoixListe[] = TABLE_TYPES_SORTIE.map((t) => ({ valeur: String(t.nId), libelle: t.sLibelle }));

/**
 * Types de régie proposés selon le type de sortie (sélection de « Type de sortie » et `Charge_operation`) :
 * toute la table pour une vente ; sinon la seule ligne du laissez-passer, affichée par son code
 * (`Renvoi_CodeTableMemoire_Sur_ID(tTab_TypeRegie, nTypeRegie_Laissez_Passer)`).
 */
export function typesRegiePourSortie(idTypeSortie: number): ChoixListe[] {
  if (idTypeSortie === TYPE_SORTIE_VENTE) {
    return TABLE_TYPES_REGIE.map((t) => ({ valeur: String(t.nId), libelle: t.sLibelle }));
  }
  return TABLE_TYPES_REGIE.filter((t) => t.nId === TYPE_REGIE_LAISSEZ_PASSER).map((t) => ({ valeur: String(t.nId), libelle: t.sCode }));
}

/**
 * `controles_champs` : « Régie » n'est visible que pour les régies DAE carburation, DAE sortie bouche, DSAE
 * et demi-tarif (`Régie : transport et accompagnement..Visible`).
 */
export function regieVisible(idTypeRegie: number): boolean {
  return [TYPE_REGIE_DAE_CARBURATION, TYPE_REGIE_DAE_SORTIE_BOUCHE, TYPE_REGIE_DSAE, TYPE_REGIE_DEMI_TARIF].includes(idTypeRegie);
}
