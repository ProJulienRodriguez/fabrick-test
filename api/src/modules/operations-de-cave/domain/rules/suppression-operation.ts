import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import { controleDepotDrm } from './controle-operation';
import { moisEnLettres, TYPE_OPERATION } from './types-operation';

/*
 * Gestion_Operations.Supprime_Operation(nIDOPERATIONS_ENTETES, bSilencieux) (docs/origine/procedures-3.md
 * l. 727-897), appelée par Historique des opérations › Supprimer (bSilencieux = Faux) et par RAD_VALIDE des
 * écrans en modification (bSilencieux = Vrai), et Gestion_Stocks.Genere_Mouvement_Stock (procedures-4.md l. 1198-1227).
 */

/** Code renvoyé quand le mot de passe de niveau n'a pas été saisi (même convention que le socle). */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';
/** Demande_Autorisation(3, "Suppression d'une opération"). */
export const NIVEAU_SUPPRESSION = 3;
export const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

/** [COM-R6] SansEspace(sMotDePasse) <> "" : sans mot de passe, la demande revient à l'interface (question d'origine). */
export function exigerMotDePasse(motDePasse: string | undefined): asserts motDePasse is string {
  if ((motDePasse ?? '').trim() === '') throw new BusinessError('conflict', QUESTION_MOT_DE_PASSE, CODE_AUTORISATION_REQUISE);
}

/** [COM-R6] SI PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → « Accès protégé niveau [nNiveauDemande] refusé. » */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) throw new BusinessError('invalid', `Accès protégé niveau ${niveauDemande} refusé.`);
}

/**
 * [COM-R107] Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) : si la DRM du mois est déposée,
 * la suppression est refusée avec l'info d'origine (deux lignes). En mode silencieux, l'origine refuse sans
 * message : la cible renvoie le même message (aucune réponse muette possible par l'API).
 */
export function verifierDrmPourSuppression(drmDeposeeAAAAMM: string | undefined, aaaammOperation: string, numOperation: string): void {
  if (controleDepotDrm(drmDeposeeAAAAMM, aaaammOperation)) return;
  const depot = drmDeposeeAAAAMM ?? '';
  throw new BusinessError(
    'invalid',
    `Le dépôt de la DRM du mois de ${moisEnLettres(depot)} ${depot.slice(0, 4)} a déjà été validé.\nSuppression de l'opération N° ${numOperation} interdite`,
  );
}

export const QUESTION_COMPTEURS =
  "Les opérations de distillation et de repasse modifient les compteurs alcooliques.\nLeur suppression entraine un decalage entre l'index du compteur et le volume d'alcool produit.\nVous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.\nConfirmez-vous la suppression ?";

export function questionSuppression(numOperation: string): string {
  return `Confirmez-vous la suppression complète de l'opération N° ${numOperation} ?\nL'intégralité de l'opération sera supprimée.`;
}

export function questionIrreversible(numOperation: string): string {
  return `La suppression de l'opération N° ${numOperation} est irréversible et supprimera l'intégralité de l'opération.\nConfirmez-vous la suppression complète de l'opération N° ${numOperation} ?`;
}

export interface ConfirmationsSuppression {
  confirmeCompteurs?: boolean;
  confirme?: boolean;
  confirmeIrreversible?: boolean;
}

/** [COM-R107] Les trois ouinon(non, …) de Supprime_Operation, dans l'ordre ; ignorés en mode silencieux. */
export function exigerConfirmationsSuppression(typeOperation: number, numOperation: string, c: ConfirmationsSuppression, silencieux: boolean): void {
  if (silencieux) return;
  const avecCompteur = typeOperation === TYPE_OPERATION.Distillation || typeOperation === TYPE_OPERATION.Repasse;
  if (avecCompteur) exigerConfirmation(c.confirmeCompteurs === true, QUESTION_COMPTEURS);
  exigerConfirmation(c.confirme === true, questionSuppression(numOperation));
  exigerConfirmation(c.confirmeIrreversible === true, questionIrreversible(numOperation));
}

/** Quantités d'un mouvement de stock (rQte, QTE_ALCOOL, rQTE_PIQUETTE). */
export interface Mouvement {
  qte: number;
  qteAlcool: number;
  qtePiquette: number;
}

/** Ligne supprimée : quantités d'entrée ou de sortie. */
export interface LigneASupprimer {
  PRODUIT_ENTREE?: boolean | null;
  QTE_ENTREE?: number | string | null;
  QTE_PIQUETTE_ENTREE?: number | string | null;
  QTE_ALCOOL_ENTREE?: number | string | null;
  QTE_SORTIE?: number | string | null;
  QTE_PIQUETTE_SORTIE?: number | string | null;
  QTE_ALCOOL_SORTIE?: number | string | null;
}

const n = (v: number | string | null | undefined): number => Number(v ?? 0);
const T = TYPE_OPERATION;

/** Entrée : piquette reportée (vrai) ou mise à 0 (faux) ; absent : l'entrée n'est pas ventilée en stock. */
const PIQUETTE_EN_ENTREE: Readonly<Record<number, boolean>> = {
  [T.Apport]: false,
  [T.Achat]: true,
  [T.RelogementEntree]: true,
  [T.Distillation]: false,
  [T.Repasse]: false,
  [T.DilutionAlcoolique]: true,
  [T.Embouteillage]: false,
  [T.Regularisation]: true,
};

/** Sortie : piquette reportée (vrai) ou mise à 0 (faux) ; absent : la sortie n'est pas ventilée en stock. */
const PIQUETTE_EN_SORTIE: Readonly<Record<number, boolean>> = {
  [T.Distillation]: true,
  [T.Repasse]: false,
  [T.DilutionAlcoolique]: true,
  [T.Embouteillage]: false,
  [T.Regularisation]: true,
  [T.RelogementSortie]: true,
  [T.Vente]: true,
};

/**
 * Supprime_Operation, ventilation des stocks d'une ligne supprimée (l. 763-862) :
 * - inventaire : « recalcul » (Recalcule_Stocks après la suppression) ;
 * - inventaire postérieur pour ce produit, ce site et ce sous-entrepositaire : aucun mouvement ;
 * - entrée : on retire la quantité entrée ; sortie : on rajoute la quantité sortie ; selon le type.
 */
export function mouvementDeSuppression(typeOperation: number, ligne: LigneASupprimer, inventairePosterieur: boolean): Mouvement | 'recalcul' | undefined {
  if (inventairePosterieur) return undefined;
  if (typeOperation === T.Inventaire) return 'recalcul';
  if (ligne.PRODUIT_ENTREE === true) {
    const piquette = PIQUETTE_EN_ENTREE[typeOperation];
    if (piquette === undefined) return undefined;
    return { qte: -n(ligne.QTE_ENTREE), qteAlcool: -n(ligne.QTE_ALCOOL_ENTREE), qtePiquette: piquette ? -n(ligne.QTE_PIQUETTE_ENTREE) : 0 };
  }
  const piquette = PIQUETTE_EN_SORTIE[typeOperation];
  if (piquette === undefined) return undefined;
  return { qte: n(ligne.QTE_SORTIE), qteAlcool: n(ligne.QTE_ALCOOL_SORTIE), qtePiquette: piquette ? n(ligne.QTE_PIQUETTE_SORTIE) : 0 };
}

/** Genere_Mouvement_Stock (bInventaire = Faux) : quantités du stock (0 s'il n'existe pas) augmentées du mouvement. */
export function appliquerMouvement(
  stock: { QTE?: number | string | null; QTE_ALCOOL?: number | string | null; QTE_PIQUETTE?: number | string | null } | undefined,
  m: Mouvement,
): { QTE: number; QTE_ALCOOL: number; QTE_PIQUETTE: number } {
  return { QTE: n(stock?.QTE) + m.qte, QTE_ALCOOL: n(stock?.QTE_ALCOOL) + m.qteAlcool, QTE_PIQUETTE: n(stock?.QTE_PIQUETTE) + m.qtePiquette };
}

/** Opération lue pour Renvoi_Inventaire_Postérieur_Existe. */
export interface OperationLue {
  IDTYPE_OPERATION?: number | string | null;
  IDSITES_DISTILLERIES?: number | string | null;
  IDSOUS_ENTREPOSITAIRES?: number | string | null;
  DATE_MVT?: string | null;
  produits: ReadonlyArray<number | string | null | undefined>;
}

const memeId = (a: unknown, b: unknown): boolean => String(a ?? '') === String(b ?? '');
const instant = (v: string | null | undefined): number => Date.parse(v ?? '');

/**
 * Renvoi_Inventaire_Postérieur_Existe (procedures-4.md l. 1347-1378) : existe-t-il une opération d'inventaire
 * du même site et sous-entrepositaire, de DATE_MVT strictement postérieure, contenant le produit ?
 */
export function inventairePosterieurExiste(operations: readonly OperationLue[], idProduit: unknown, site: unknown, sousEntrepositaire: unknown, dateMvt: string | null | undefined): boolean {
  const reference = instant(dateMvt);
  return operations.some(
    (op) =>
      Number(op.IDTYPE_OPERATION) === T.Inventaire &&
      memeId(op.IDSITES_DISTILLERIES, site) &&
      memeId(op.IDSOUS_ENTREPOSITAIRES, sousEntrepositaire) &&
      instant(op.DATE_MVT) > reference &&
      op.produits.some((p) => memeId(p, idProduit)),
  );
}
