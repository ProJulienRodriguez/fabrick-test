/**
 * Réglages du circuit documentaire, définis à ce seul endroit.
 *
 * À reprendre : valeurs de gsNomAppli et gsSociete, écrites dans GED_OBJET.Application et GED_OBJET.Société
 * (Controle_Object_ICS) et utilisées par GET_idObjet pour retrouver l'objet d'un enregistrement. Elles ne sont
 * dans aucun document de l'espace. Tant qu'elles ne sont pas définies, l'objet est retrouvé par la table et le
 * numéro d'enregistrement seuls, et créé sans application ni société.
 */
export interface ReglagesGed {
  application: string | undefined;
  societe: string | undefined;
}

export const REGLAGES_GED = Symbol('REGLAGES_GED');

export const REGLAGES_GED_EXPLOITATION: ReglagesGed = { application: undefined, societe: undefined };
