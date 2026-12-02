import type { ApporteurExport, ContactApporteur, SommeApports } from '../../domain/rules/export-ag';

/**
 * Lectures de l'export « Invitation AG » (Exportation des parts sociales Invitation AG.RAD_AFFICHE) hors de PARTS_HISTORIQUE_MVT : APPORTEURS (L5),
 * APPORTS (propriété de L11, DEC-38), APPORTEURS_CONTACTS et CONTACTS (Req_Table_APPORTEURS_CONTACTS). Lecture seule,
 * permise sur les tables d'un autre module par DEC-04 ; port voisin de ContextePartsPort, comme décidé par le référent
 * technique (DECISIONS.md, export « Invitation AG », option (a)).
 */
export abstract class LecturesExportAgPort {
  /** POUR TOUT APPORTEURS SUR CODE_APPORTEUR : tous les apporteurs, inactifs compris, par code croissant. */
  abstract apporteurs(): Promise<ApporteurExport[]>;
  /** Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales(id, nCampagne) pour chaque apporteur mouvementé. */
  abstract soldesParts(campagne: number): Promise<ReadonlyMap<number, number>>;
  /** rReqapport (l. 345-361) : SUM(POIDSNET, VOLUMEL, VOLUMEV) des apports de la campagne, non annulés, du type donné. */
  abstract sommesApports(campagne: number, typeApport: number): Promise<SommeApports[]>;
  /** Req_Table_APPORTEURS_CONTACTS de tous les apporteurs, par apporteur puis identifiant de contact (ordre supposé). */
  abstract contacts(): Promise<ContactApporteur[]>;
}
