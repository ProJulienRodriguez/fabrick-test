import type { SysChampsComplementsDefinition } from '../sys-champs-complements-definition';

/*
 * Colonnes « champs complémentaires » d'une liste de fiches (Compléments, Compléments :
 * ChargerTableauChampsComple → Composant_Champs_Complementaires.Renvoyer_Liste_Champs_Complementaires,
 * docs/origine/procedures.md l. 424-461 ; CreerTableChampsComple → Champs_Complementaires_Definition.DonneNomColonne,
 * l. 272-273). Lecture pure : les définitions sont reçues en paramètre. Aucune règle de refus ici.
 */

/** Préfixe exclu par la requête d'origine : « Nom_Champ Not Like 'Zone libre%' ». */
export const PREFIXE_ZONE_LIBRE = 'Zone libre';

/** Une colonne de la liste : la définition et le nom de colonne d'origine. */
export interface ColonneChampComplementaire {
  /** DonneNomColonne : "COL_CC_" + IDSYS_CHAMPS_COMPLEMENTS_DEFINITION. */
  nomColonne: string;
  definition: SysChampsComplementsDefinition;
}

/** DonneNomColonne : renvoyer "COL_CC_" + :IDSYS_CHAMPS_COMPLEMENTS_DEFINITION. */
export function nomColonneChampComplementaire(id: number | undefined): string {
  return `COL_CC_${id ?? ''}`;
}

function numero(definition: SysChampsComplementsDefinition): number {
  return Number(definition.Complement_Numero ?? 0);
}

/**
 * Renvoyer_Liste_Champs_Complementaires(sTable) : « Where Table_Lie = sTable And Nom_Champ Not Like 'Zone libre%'
 * Order By Complement_Numero ». Comparaison sensible à la casse (déduction : la sensibilité du LIKE de la base
 * d'origine n'est pas documentée). Tri stable : à numéro égal, l'ordre reçu est gardé.
 */
export function colonnesChampsComplementaires(
  table: string,
  definitions: readonly SysChampsComplementsDefinition[],
): ColonneChampComplementaire[] {
  return definitions
    .filter((definition) => definition.Table_Lie === table)
    .filter((definition) => !String(definition.Nom_Champ ?? '').startsWith(PREFIXE_ZONE_LIBRE))
    .sort((a, b) => numero(a) - numero(b))
    .map((definition) => ({
      nomColonne: nomColonneChampComplementaire(definition.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION),
      definition,
    }));
}
