import { BusinessError } from '../../../../core/errors/business-error';
import type { AlcoolObtenu } from '../alcool-obtenu';
import type { ApportTransfertRepartition } from '../apport-transfert-repartition';

/*
 * Boutons « Enregistrer » de Apurement SV8 (docs/origine/fen_apurementsv8.md) et méthodes d'enregistrement de
 * clApurementSV8 (docs/origine/procedures.md, procedures-3.md). Fonctions pures.
 */

export const MESSAGE_TRANSFERTS_NON_MODIFIES = "Aucune modification n'a été effectuée sur les transferts";
export const MESSAGE_REPARTITION_NON_MODIFIEE = "Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu";
export const MESSAGE_ALCOOL_OBTENU_NON_MODIFIE = "Aucune modification n'a été effectuée sur l'alcool obtenu";

/**
 * [DEC-R37] Enreg_Transferts (l. 887) : SI PAS monApurement:bTransfertsModifies() → Info « Aucune modification n'a été
 * effectuée sur les transferts », RETOUR. bTransfertsModifies : un transfert au moins porte bTransfertModifie.
 */
export function verifierTransfertsModifies(nombreDeTransfertsModifies: number): void {
  if (nombreDeTransfertsModifies <= 0) throw new BusinessError('invalid', MESSAGE_TRANSFERTS_NON_MODIFIES);
}

/**
 * [DEC-R44] Enreg_AffectationObtenu (l. 1116) : SI PAS monApurement:bAffectationlObtenuModifie() → Info « Aucune
 * modification n'a été effectuée sur la répartition de l'alcool obtenu », RETOUR. bAffectationlObtenuModifie : une ligne
 * site × M/L/V au moins porte monAlcoolProduit:bRepartitionEffectuee.
 */
export function verifierRepartitionObtenuModifiee(nombreDeLignesReparties: number): void {
  if (nombreDeLignesReparties <= 0) throw new BusinessError('invalid', MESSAGE_REPARTITION_NON_MODIFIEE);
}

/**
 * Enreg_AlcoolObtenu (l. 742, règle sans identifiant dans le service) : SI PAS monApurement:bAlcoolObtenuModifie() →
 * Info « Aucune modification n'a été effectuée sur l'alcool obtenu », RETOUR.
 */
export function verifierAlcoolObtenuModifie(nombreDeLignesModifiees: number): void {
  if (nombreDeLignesModifiees <= 0) throw new BusinessError('invalid', MESSAGE_ALCOOL_OBTENU_NON_MODIFIE);
}

/** Valeurs saisies d'une ligne site × M/L/V (clAlcoolObtenu_apurementSV8). */
export interface AlcoolObtenuSaisi {
  IDSITES_DISTILLERIES: number;
  TypeMLV: string;
  HLAlcoolObtenu: number;
  DegreObtenu: number;
  DegreObtenuNonarrondi: number;
}

/**
 * Enregistre_VolAlcool_Obtenu (procedures-3.md l. 485-499) : ligne ALCOOL_OBTENU de (campagne en cours, site, M/L/V) ;
 * absente, elle est créée avec DoitEtreAffecte = Vrai. Renvoie l'identifiant à modifier (absent : création) et les valeurs.
 */
export function ligneAlcoolObtenuAEnregistrer(
  existantes: readonly AlcoolObtenu[],
  campagne: number,
  saisie: AlcoolObtenuSaisi,
): { id?: string; valeurs: Partial<AlcoolObtenu> } {
  const trouvee = existantes.find(
    (l) => Number(l.CAMPAGNE) === campagne && Number(l.IDSITES_DISTILLERIES) === saisie.IDSITES_DISTILLERIES && l.TypeMLV === saisie.TypeMLV,
  );
  const valeurs: Partial<AlcoolObtenu> = {
    HLAlcoolObtenu: saisie.HLAlcoolObtenu,
    DegreObtenu: saisie.DegreObtenu,
    DegreObtenuNonarrondi: saisie.DegreObtenuNonarrondi,
  };
  if (trouvee) return { id: String(trouvee.IDALCOOL_OBTENU), valeurs };
  return {
    valeurs: { CAMPAGNE: campagne, IDSITES_DISTILLERIES: saisie.IDSITES_DISTILLERIES, TypeMLV: saisie.TypeMLV, DoitEtreAffecte: true, ...valeurs },
  };
}

/** Un apport lié à un transfert (clApport_transfert_repartition_appSV8). */
export interface ApportLie {
  IDAPPORTS: number;
  POIDSNET: number;
  VOLUME: number;
  ALCP: number;
  ALCOOLOBTENU: number;
}

export interface PlanRepartition {
  aSupprimer: string[];
  aModifier: Array<{ id: string; valeurs: Partial<ApportTransfertRepartition> }>;
  aCreer: Array<Partial<ApportTransfertRepartition>>;
}

/**
 * clAPPORT_TRANSFERT_ApurementSV8.Enregistrer_Repartition (procedures-3.md l. 565-595) : pour un transfert, les lignes
 * d'APPORT_TRANSFERT_REPARTITION retrouvées dans tabApportsLies (même transfert, même apport) sont modifiées, les autres
 * supprimées ; les apports liés absents de la base sont ajoutés.
 */
export function planifierRepartition(idTransfert: number, existantes: readonly ApportTransfertRepartition[], voulus: readonly ApportLie[]): PlanRepartition {
  const plan: PlanRepartition = { aSupprimer: [], aModifier: [], aCreer: [] };
  const touches = new Set<number>();
  for (const ligne of existantes) {
    if (Number(ligne.IDAPPORT_TRANSFERT) !== idTransfert) continue;
    const voulu = voulus.find((v) => v.IDAPPORTS === Number(ligne.IDAPPORTS));
    if (voulu) {
      plan.aModifier.push({ id: String(ligne.IDAPPORT_TRANSFERT_REPARTITION), valeurs: { ...voulu, IDAPPORT_TRANSFERT: idTransfert } });
      touches.add(voulu.IDAPPORTS);
    } else {
      plan.aSupprimer.push(String(ligne.IDAPPORT_TRANSFERT_REPARTITION));
    }
  }
  for (const voulu of voulus) {
    if (touches.has(voulu.IDAPPORTS)) continue;
    plan.aCreer.push({ ...voulu, IDAPPORT_TRANSFERT: idTransfert });
    touches.add(voulu.IDAPPORTS);
  }
  return plan;
}
