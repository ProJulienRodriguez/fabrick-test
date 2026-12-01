import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Suppression d'un transfert d'apports depuis Liste des transferts d'apports : BDD.Controle_Avant_Modifications(sTable, sFiltre, 3)
 * (docs/origine/procedures.md l. 108-173, cas APPORT_TRANSFERT, règles l. 61 et l. 69), seulement si
 * Apports_Procedures.Transfert_Avec_Relogement_Prod() est vrai (procedures.md l. 26-35).
 */

export const FAMILLE_OPTIONS = 'Dossier[Options]';
export const CLEF_TRANSFERT_RELOGEMENT_PROD = 'TransfertApportRelogementProd';
export const CLEF_DEPOT_DRM = 'DRMDEPOTAAAAMM';

/**
 * Transfert_Avec_Relogement_Prod : Module_Actif(nModule_Production) puis, seulement si le module est actif,
 * Parametre_Lit("Dossier[Options]", "TransfertApportRelogementProd") = 1. `valeurParametre` n'est lu que si le
 * module est actif (comme à l'origine).
 */
export async function transfertAvecRelogementProd(moduleProductionActif: boolean, valeurParametre: () => Promise<string | undefined>): Promise<boolean> {
  if (!moduleProductionActif) return false;
  return Number(await valeurParametre()) === 1;
}

/**
 * Gestion_DRM.Controle_DepotDRM(sAAAAMM, Vrai) (procedures-2.md l. 993-1015) : sans mois de dépôt enregistré, la saisie
 * est permise ; sinon elle est refusée si le mois de dépôt est supérieur ou égal (comparaison de chaînes AAAAMM) au mois
 * du mouvement.
 */
export function controleDepotDrm(drmDeposeeAAAAMM: string | undefined, aaaammMouvement: string): boolean {
  if (drmDeposeeAAAAMM === undefined || drmDeposeeAAAAMM === '') return true;
  return !(drmDeposeeAAAAMM >= aaaammMouvement);
}

export const messageSuppressionSansOperation = (id: string | number): string =>
  `Transfert N° ${id}\nLa suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement)`;

export const messageSuppressionDrmCloturee = (id: string | number): string =>
  `Transfert N° ${id}\nLa suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé)`;

/** Ce que la règle lit pour un transfert à supprimer. */
export interface ContexteSuppressionTransfert {
  idTransfert: string | number;
  /** Transfert_Avec_Relogement_Prod(). */
  relogementProd: boolean;
  /** APPORT_TRANSFERT.IDOPERATIONS_ENTETES_SORTIE (vide = 0). */
  idOperationSortie: number;
  /** OPERATIONS_ENTETES.AAAAMM de l'opération de sortie, absent si HLitRecherchePremier échoue. */
  aaaammOperationSortie: string | undefined;
  /** Parametre_Lit("Dossier[Options]", "DRMDEPOTAAAAMM"). */
  drmDeposeeAAAAMM: string | undefined;
}

/**
 * [COM-R1] SI sTable = APPORT_TRANSFERT ET nAction DANS 3 ET Transfert_Avec_Relogement_Prod() ET
 *          IDOPERATIONS_ENTETES_SORTIE = 0 → « Transfert N° … La suppression des transferts d'apports n'est pas possible
 *          (opérations de relogements créées automatiquement) »
 * [COM-R2] … ET PAS (IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, …) ET
 *          PAS Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → « Transfert N° … (opérations de relogements crées
 *          automatiquement sur un mois dont la DRM est clôturé) »
 * Info(s1, s2) : deux lignes, réunies par un retour à la ligne (déduction).
 */
export function verifierSuppressionTransfert(ctx: ContexteSuppressionTransfert): void {
  if (!ctx.relogementProd) return;
  if (ctx.idOperationSortie === 0) throw new BusinessError('invalid', messageSuppressionSansOperation(ctx.idTransfert));
  if (ctx.aaaammOperationSortie === undefined) return;
  if (!controleDepotDrm(ctx.drmDeposeeAAAAMM, ctx.aaaammOperationSortie)) {
    throw new BusinessError('invalid', messageSuppressionDrmCloturee(ctx.idTransfert));
  }
}
