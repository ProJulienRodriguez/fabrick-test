/*
 * Types d'opération (IDTYPE_OPERATION) : valeurs des constantes nOperation_* relevées en commentaire
 * dans le code d'origine (docs/origine/procedures-6.md l. 781-791, table_operations_lignes.md l. 1554-1564).
 */
export const TYPE_OPERATION = {
  Inventaire: 1,
  Apport: 2,
  Achat: 3,
  RelogementEntree: 4,
  Distillation: 5,
  Repasse: 6,
  DilutionAlcoolique: 7,
  Embouteillage: 8,
  Regularisation: 9,
  RelogementSortie: 10,
  Vente: 11,
} as const;

/** Mois en lettres (NuméroDeMoisVersLettre, en français). */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** NuméroDeMoisVersLettre(Val(Droite(sAAAAMM, 2))) : '' si le mois est hors 1..12. */
export function moisEnLettres(aaaamm: string): string {
  return MOIS[Number(aaaamm.slice(-2)) - 1] ?? '';
}
