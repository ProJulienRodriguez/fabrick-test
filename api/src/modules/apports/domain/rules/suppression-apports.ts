import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import { aaaammDeDate, controleDepotDrm, moisEtAnnee } from './drm';

/*
 * Liste des apports › Supprimer / Administrateur : procédure locale Supprimer() de Liste des apports
 * (docs/origine/table_apports.md l. 515-780). bAdminSuppr : suppression physique (Administrateur) ;
 * sinon les apports sont marqués comme annulés.
 */

/** Apport sélectionné, lu dans APPORTS (l. 542). */
export interface ApportSelectionne {
  IDAPPORTS?: number | string | null;
  NUM_APPORT?: string | null;
  IDCONTRAT?: number | string | null;
  ID_REPARTION?: number | string | null;
  IDPREFACTURES_ENTETES?: number | string | null;
  IDPREFACTURES_ENTETES_GROUPEMENT?: number | string | null;
  IDOPERATIONS_LIGNES?: number | string | null;
  DATE?: string | null;
  FLAGAPPORTANNULE?: boolean | null;
}

/** Indicateurs calculés sur la sélection (l. 541-584). */
export interface EtatSelection {
  facture: boolean;
  prefacture: boolean;
  dansOperation: boolean;
  dansRepartition: boolean;
  dansTransfert: boolean;
  /** dDatePremierSel : plus ancienne date de la sélection (AAAA-MM-JJ), absente si aucune date valide. */
  datePremierSel?: string;
}

/** Réponses de l'utilisateur aux dialogues, dans l'ordre où l'origine les pose. */
export interface ConfirmationsSuppressionApports {
  confirmeFactures?: boolean;
  confirmeOperation?: boolean;
  confirmeRepartition?: boolean;
  confirmeDrm?: boolean;
  confirme?: boolean;
}

const positif = (v: unknown): boolean => Number(v ?? 0) > 0;
const cle = (v: unknown): string => String(v ?? '');

/**
 * Parcours de la sélection (l. 541-584) : répartition (ID_REPARTION > 0), affectation aux transferts (ligne de
 * APPORT_TRANSFERT_REPARTITION), préfacturé (IDPREFACTURES_ENTETES ou IDPREFACTURES_ENTETES_GROUPEMENT > 0) et
 * facturé (ligne de FACTURES_ENTETES de ce IDPREFACTURES_ENTETES), opération de régie, plus ancienne date.
 */
export function etatDeSelection(
  apports: readonly ApportSelectionne[],
  prefacturesFacturees: ReadonlySet<string>,
  apportsEnTransfert: ReadonlySet<string>,
): EtatSelection {
  const prefactures = apports.flatMap((a) => [a.IDPREFACTURES_ENTETES, a.IDPREFACTURES_ENTETES_GROUPEMENT]).filter(positif);
  const etat: EtatSelection = {
    facture: prefactures.some((p) => prefacturesFacturees.has(cle(p))),
    prefacture: prefactures.length > 0,
    dansOperation: apports.some((a) => positif(a.IDOPERATIONS_LIGNES)),
    dansRepartition: apports.some((a) => positif(a.ID_REPARTION)),
    dansTransfert: apports.some((a) => apportsEnTransfert.has(cle(a.IDAPPORTS))),
  };
  const datePremierSel = plusAncienneDate(apports);
  return datePremierSel === undefined ? etat : { ...etat, datePremierSel };
}

/** dDatePremierSel = min(dDatePremierSel, APPORTS.DATE) sur les dates valides. */
function plusAncienneDate(apports: readonly ApportSelectionne[]): string | undefined {
  let plusAncienne: string | undefined;
  for (const a of apports) {
    if (aaaammDeDate(a.DATE) === '' || !a.DATE) continue;
    if (plusAncienne === undefined || a.DATE < plusAncienne) plusAncienne = a.DATE;
  }
  return plusAncienne;
}

/** [APP-R34] TableSelectOccurrence(sTable) = 0 → Erreur « Aucune ligne sélectionnée dans la liste en cours ». */
export const MESSAGE_AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';

export function verifierSelectionNonVide(ids: readonly unknown[]): void {
  if (ids.length === 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_SELECTION);
}

/** Dialogue("La sélection effectuée contient des apports %2. Confirmez-vous l'opération de %1", %1, %2). */
export function questionSelection(operation: string, apports: string): string {
  return `La sélection effectuée contient des apports ${apports}. Confirmez-vous l'opération de ${operation}`;
}

const operation = (admin: boolean): string => (admin ? 'suppression des lignes sélectionnées (admin) ?' : 'marquer les lignes sélectionnées comme annulées ?');
/** %1 du dialogue de la DRM : même libellé sans « ? » (l. 660). */
const operationDrm = (admin: boolean): string => (admin ? 'suppression des lignes sélectionnées (admin)' : 'marquer les lignes sélectionnées comme annulées');

/** [APP-R29] Apports facturés ou préfacturés (l. 587-605). */
export function questionFactures(admin: boolean, facture: boolean): string {
  return questionSelection(operation(admin), facture ? 'facturés' : 'pré facturés');
}

/** [APP-R30] sMessageOP des apports déjà générés dans la régie (l. 607-612). */
export function questionOperation(admin: boolean): string {
  const verbe = admin ? 'supprimez' : 'annulez';
  return questionSelection(
    operation(admin),
    `ayant déjà fait l'objet d'une génération d'apport dans la régie, si vous les ${verbe} vous devrez passer un mouvement compensateur dans la régie`,
  );
}

/** [APP-R31] sMessageOP des apports déjà répartis (l. 627-632). */
export function questionRepartition(admin: boolean): string {
  const verbe = admin ? 'supprimez' : 'annulez';
  return questionSelection(
    operation(admin),
    `ayant déjà fait l'objet d'une répartition cave/groupement, si vous les ${verbe} vous devrez supprimer les apports issus des répartitions et relancer la répartition cave/groupement`,
  );
}

/** [APP-R33] DRM déposée pour le mois de la plus ancienne date (l. 660). */
export function questionDrm(admin: boolean, dernierDepotAAAAMM: string): string {
  return questionSelection(operationDrm(admin), ` pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM ${moisEtAnnee(dernierDepotAAAAMM)})`);
}

/** [APP-R32] Erreur("Apports", "…apurement SV8.", "Suppression impossible.") : une ligne par paramètre. */
export const MESSAGE_APPORTS_EN_TRANSFERT =
  "Apports\nLa sélection effectuée contient des apports qui ont déjà fait l'objet d'une affectation aux transferts dans l'apurement SV8.\nSuppression impossible.";

/** Confirmation finale (l. 678-685). */
export function questionFinale(admin: boolean): string {
  return admin ? 'Confirmez vous la suppression des lignes sélectionnées (admin) ?' : 'Marquer les lignes sélectionnées comme annulées ?';
}

/** Une étape de contrôle : la question posée, si l'utilisateur l'a confirmée, et si elle exige ensuite Demande_Autorisation(3). */
export interface EtapeSuppression {
  question: string;
  confirme: boolean;
}

/**
 * Dialogues d'avertissement, dans l'ordre de l'origine ([APP-R29], [APP-R30], [APP-R31], [APP-R33]) : chacun est suivi
 * de Demande_Autorisation(3). [APP-R32] (affectation aux transferts) refuse entre [APP-R31] et [APP-R33].
 * Renvoie les étapes à confirmer ; lève l'erreur [APP-R32] à sa place dans la séquence (après les étapes qui la précèdent).
 */
export function etapesAvertissement(
  etat: EtatSelection,
  admin: boolean,
  dernierDepotAAAAMM: string | undefined,
  c: ConfirmationsSuppressionApports,
): { avant: EtapeSuppression[]; transfertInterdit: boolean; apres: EtapeSuppression[] } {
  const avant: EtapeSuppression[] = [];
  if (etat.facture || etat.prefacture) avant.push({ question: questionFactures(admin, etat.facture), confirme: c.confirmeFactures === true });
  if (etat.dansOperation) avant.push({ question: questionOperation(admin), confirme: c.confirmeOperation === true });
  if (etat.dansRepartition) avant.push({ question: questionRepartition(admin), confirme: c.confirmeRepartition === true });
  const apres: EtapeSuppression[] = [];
  const aaaamm = aaaammDeDate(etat.datePremierSel);
  if (aaaamm !== '' && !controleDepotDrm(dernierDepotAAAAMM, aaaamm)) {
    apres.push({ question: questionDrm(admin, dernierDepotAAAAMM ?? ''), confirme: c.confirmeDrm === true });
  }
  return { avant, transfertInterdit: etat.dansTransfert, apres };
}

/** Dialogue d'une étape : 409 « confirmation_requise » avec la question d'origine tant qu'elle n'est pas confirmée. */
export function exigerEtape(etape: EtapeSuppression): void {
  exigerConfirmation(etape.confirme, etape.question);
}

/** [APP-R32] Apports affectés aux transferts dans l'apurement SV8 : suppression impossible. */
export function refuserApportsEnTransfert(): never {
  throw new BusinessError('invalid', MESSAGE_APPORTS_EN_TRANSFERT);
}

/**
 * [APP-R35] BDD.Controle_Avant_Modifications(sNomFic = APPORTS, sFiltre, 4 - bAdminSuppr) : les contrôles de cette procédure
 * visent PARTS_HISTORIQUE_MVT ([COM-R37], [COM-R38]) et APPORT_TRANSFERT ([COM-R1], [COM-R2]) ; aucun ne vise APPORTS,
 * elle renvoie donc Vrai et ne bloque jamais la suppression des apports. Vrai pour toute table hors de ces deux-là
 * (leurs contrôles relèvent des modules qui les portent).
 */
const TABLES_CONTROLEES_AVANT_MODIFICATION: readonly string[] = ['PARTS_HISTORIQUE_MVT', 'APPORT_TRANSFERT'];

export function controleAvantModifications(table: string): boolean {
  return !TABLES_CONTROLEES_AVANT_MODIFICATION.includes(table);
}

/** [APP-R36] Contrat de l'apport bloqué par un autre poste (info puis RepriseSaisie). */
export function messageContratBloque(numApport: string): string {
  return `Le contrat associé à l'apport ${numApport} est bloqué par un autre poste. Le libérer pour supprimer cet apport.`;
}

/** [COM-R9] Bloque_Enregistrement, bAfficheMessage par défaut : enregistrement bloqué par un autre poste. */
export const MESSAGE_ENREGISTREMENT_BLOQUE = "L'enregistrement est en cours de modification sur un autre poste.";
/** [COM-R10] Bloque_Enregistrement, bAfficheMessage par défaut : enregistrement supprimé par un autre poste. */
export const MESSAGE_ENREGISTREMENT_SUPPRIME = "L'enregistrement vient d'être supprimé par un autre poste.";

/**
 * Annulation d'un apport (l. 740-743) : si l'apport n'est pas déjà annulé, FLAGAPPORTANNULE = Vrai et
 * DATEANNULATION = DateDuJour() ; un apport déjà annulé est réenregistré tel quel.
 */
export function annulation(apport: ApportSelectionne, aujourdhui: string): { FLAGAPPORTANNULE: boolean; DATEANNULATION: string } | undefined {
  if (apport.FLAGAPPORTANNULE === true) return undefined;
  return { FLAGAPPORTANNULE: true, DATEANNULATION: aujourdhui };
}

/** Info("La suppression a échoué." / "L'annulation de la ligne a échoué.", sHerreurLongueHF), puis SORTIR. */
export function messageEchecEcriture(admin: boolean, motif: string): string {
  return `${admin ? 'La suppression a échoué.' : "L'annulation de la ligne a échoué."}\n${motif}`;
}
