import { BusinessError } from '../../../../core/errors/business-error';

/*
 * BDD.Controle_Avant_Modifications(sTable, sFiltreRecu, nAction) — docs/origine/procedures.md l. 42-144, appelée par
 * Liste des envois de courriels, Liste des liens internets et Listes des textes courriers (docs/origine/table_*.md, Ouvre_Fiche l. 418 et 462,
 * Supprimer l. 580) ; nAction : 1 ajout, 2 modif, 3 suppression. La procédure n'a de cas (« selon sTable ») que pour
 * PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (règles de leurs lots) et bDemandePassWord reste à Faux :
 * pour les tables du lot L9, elle renvoie toujours Vrai, quelle que soit l'action.
 *
 * [COU-R1] Liste des envois de courriels › Nouveau : si PAS Controle_Avant_Modifications(EMAILING_ENTETE, "", 1) → traitement interrompu
 * [COU-R5] Liste des envois de courriels › Supprimer : si PAS Controle_Avant_Modifications(EMAILING_ENTETE, sFiltre, 3) → traitement interrompu
 * [COU-R7] Liste des liens internets › Nouveau : si PAS Controle_Avant_Modifications(LIEN_INTERNET, "", 1) → traitement interrompu
 * [COU-R11] Liste des liens internets › Supprimer : si PAS Controle_Avant_Modifications(LIEN_INTERNET, sFiltre, 3) → traitement interrompu
 * [COU-R12] Listes des textes courriers › Nouveau : si PAS Controle_Avant_Modifications(TEXTE_COURRIER, "", 1) → traitement interrompu
 * [COU-R16] Listes des textes courriers › Supprimer : si PAS Controle_Avant_Modifications(TEXTE_COURRIER, sFiltre, 3) → traitement interrompu
 * (Modifier / Consulter appellent aussi la procédure avec nAction = 2, sans identifiant de règle.)
 */

/** Tables du lot qui appellent la procédure. */
export type TableDuLot = 'EMAILING_ENTETE' | 'LIEN_INTERNET' | 'TEXTE_COURRIER';

/** nAction de l'origine : 1 ajout, 2 modif, 3 suppression. */
export const ACTION_AJOUT = 1;
export const ACTION_MODIFICATION = 2;
export const ACTION_SUPPRESSION = 3;
export type ActionModification = typeof ACTION_AJOUT | typeof ACTION_MODIFICATION | typeof ACTION_SUPPRESSION;

/** Actions pour lesquelles la procédure contrôle la table (cas du « selon sTable ») : aucune pour les tables du lot. */
const ACTIONS_CONTROLEES: Readonly<Record<TableDuLot, readonly ActionModification[]>> = {
  EMAILING_ENTETE: [],
  LIEN_INTERNET: [],
  TEXTE_COURRIER: [],
};

/**
 * Message de la cible (l'origine interrompt sans message, RepriseSaisie) : jamais levé pour les tables du lot, la
 * procédure n'ayant aucun cas pour elles.
 */
export const MESSAGE_MODIFICATION_INTERROMPUE = 'La modification est interrompue par le contrôle avant modification.';

/** Résultat de Controle_Avant_Modifications(sTable, sFiltreRecu, nAction) pour une table du lot. */
export function controleAvantModifications(table: TableDuLot, action: ActionModification): boolean {
  return !ACTIONS_CONTROLEES[table].includes(action);
}

/** Si PAS Controle_Avant_Modifications(…) → traitement interrompu (avant d'enregistrer). */
export function verifierAvantModifications(table: TableDuLot, action: ActionModification): void {
  if (!controleAvantModifications(table, action)) throw new BusinessError('forbidden', MESSAGE_MODIFICATION_INTERROMPUE);
}
