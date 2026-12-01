import { BusinessError } from '../../../../core/errors/business-error';

/** Famille et clé d'une définition de paramètre (SYS_PARAMS_DEFINITIONS.Famille, .Clef). */
export interface FamilleEtClef {
  famille: string;
  clef: string;
}

/**
 * Message de la cible (absent de l'origine) : une ligne de SYS_PARAMS_VALEURS désigne sa définition par
 * IDSYS_PARAMS_DEFINITIONS ; l'origine écrit un paramètre par sa famille et sa clé (Parametre_Ecrit) et ne rencontre
 * jamais une définition inconnue. Sans famille ni clé, le message d'origine de [COM-R130] ne peut pas être composé.
 */
export const MESSAGE_DEFINITION_INCONNUE = 'Définition de paramètre introuvable.';

/** Une ligne écrite doit désigner une définition connue : sinon, refus avant toute écriture. */
export function definitionConnue(definition: FamilleEtClef | undefined): FamilleEtClef {
  if (!definition) throw new BusinessError('invalid', MESSAGE_DEFINITION_INCONNUE);
  return definition;
}

/** Valeur écrite (sValeur) : texte de la rubrique Valeur, vide si elle est absente. */
export function valeurEcrite(valeur: unknown): string {
  if (valeur === undefined || valeur === null) return '';
  return typeof valeur === 'string' ? valeur : String(valeur);
}
