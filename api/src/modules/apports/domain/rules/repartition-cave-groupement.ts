import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Répartition Cave-groupement : Répartition Cave-groupement.controles_champs (docs/origine/fen_repartitioncavegroupement.md
 * l. 716-794) et RAD_VALIDE (l. 209-255).
 */

/** Groupement/Cave affiché par l'écran (tTabGroupement), calculé à partir des apports (tables du lot L10). */
export interface GroupementARepartir {
  sel: boolean;
  libelleSite?: string;
  raisonSociale?: string;
  idTransporteurs?: number;
}

export interface SaisieRepartition {
  IDAPPORT_TYPE: number;
  /** nTypeRepartition : 0 = répartition par transporteur. */
  typeRepartition: number;
  groupements: readonly GroupementARepartir[];
}

/**
 * Feux rouges (niveau 2, non débloquables) de controles_champs, dans l'ordre de l'origine. Le premier rencontré est rendu ;
 * [APP-R46] SI PAS Controle_Feux(Vrai, Faux) → RepriseSaisie.
 */
export function feuxRougesRepartition(saisie: SaisieRepartition): string[] {
  if (saisie.IDAPPORT_TYPE < 1) return ["Type d'apport non sélectionné"];
  if (saisie.groupements.length === 0) return ['Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition'];
  const feux: string[] = [];
  for (const g of saisie.groupements) {
    if (g.sel && (g.idTransporteurs ?? 0) < 1 && saisie.typeRepartition === 0) {
      feux.push(`Site : '${g.libelleSite ?? ''}' Groupement/Cave : '${g.raisonSociale ?? ''} transporteur non affecté`);
    }
  }
  if (!saisie.groupements.some((g) => g.sel)) feux.push("Aucun Groupement/Cave n'a été sélectionné");
  return feux;
}

/** [APP-R46] Un feu rouge allumé interdit la validation : message du feu, un par ligne. */
export function verifierFeuxRepartition(saisie: SaisieRepartition): void {
  const feux = feuxRougesRepartition(saisie);
  if (feux.length > 0) throw new BusinessError('invalid', feux.join('\n'));
}

/** [APP-R47] Dialogue de confirmation (CAS 2 : RETOUR). */
export const QUESTION_REPARTITION = 'Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?';

export function exigerConfirmationRepartition(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_REPARTITION);
}

/** Message de la cible : la génération des répartitions n'est pas encore traduite (voir le service). */
export const MESSAGE_GENERATION_NON_TRADUITE = "La génération des répartitions cave/groupement n'est pas encore disponible.";
