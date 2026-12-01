import { BusinessError } from '../../../../core/errors/business-error';
import { construireMessage } from '../../../../core/formats';
import type { PrefactureAFacturer } from '../prefacture-a-facturer';
import type { Feu } from './controle-prefacture';

/*
 * Etats.Lance_Edition_CasParticulier_ApresSelection, cas « CO-FA-02 » (docs/origine/procedures-4.md l. 173-255) :
 * passage en factures des préfactures non facturées de la campagne en cours, après confirmation des totaux ;
 * chaque préfacture est contrôlée, toute anomalie annule le traitement entier.
 */

export const MODELE_QUESTION_PASSAGE =
  'Confirmez-vous le passage de %1 préfactures en factures ? Total H.T=    %2 € Total T.V.A= %3 € Total T.T.C= %4 €';
export const MESSAGE_AUCUNE_PREFACTURE = 'Aucune Préfacture ne correspond à la sélection';
export const MESSAGE_ANOMALIES = "Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s).\nTraitement annulé.";

/**
 * NumériqueVersChaîne(m, ",2fS") : deux décimales, virgule décimale, espace séparateur des milliers.
 * Déduction (masque WinDev non documenté dans l'espace) : à valider sur une édition de l'origine.
 */
export function montantDeuxDecimales(montant: number): string {
  const [entiers, decimales] = Math.abs(montant).toFixed(2).split('.');
  const groupes: string[] = [];
  for (let fin = entiers.length; fin > 0; fin -= 3) groupes.unshift(entiers.slice(Math.max(0, fin - 3), fin));
  return `${montant < 0 ? '-' : ''}${groupes.join(' ')},${decimales}`;
}

/** Arrondi au centime des cumuls (montants monétaires de l'origine, sans erreur de virgule flottante). */
const centimes = (valeur: number): number => Math.round(valeur * 100) / 100;

// [COM-R206] SI sReference = "CO-FA-02" ET PAS (HNbEnr(Req_PREFACTURES_ENTETES) > 0) → « Aucune Préfacture ne correspond à la sélection »
export function verifierSelectionNonVide(prefactures: readonly PrefactureAFacturer[]): void {
  if (prefactures.length === 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_PREFACTURE);
}

// [COM-R202] Dialogue « Confirmez-vous le passage de %1 préfactures en factures ? … » : Annuler (2) → rien n'est fait
export function questionPassageEnFactures(prefactures: readonly PrefactureAFacturer[]): string {
  const total = (champ: 'MONTANT_HT' | 'MONTANT_TVA' | 'MONTANT_TTC'): string =>
    montantDeuxDecimales(centimes(prefactures.reduce((somme, p) => somme + p[champ], 0)));
  return construireMessage(MODELE_QUESTION_PASSAGE, prefactures.length, total('MONTANT_HT'), total('MONTANT_TVA'), total('MONTANT_TTC'));
}

/**
 * [COM-R203] SI PAS Controle_Feux(Vrai) ET feu de niveau 2 → rejet « Préfacture N ° [NUM_PREFACTURE]↵[message] » (un par feu rouge)
 * [COM-R204] SINON SI Est_Facture() → rejet « Préfacture N ° [NUM_PREFACTURE] déjà facturée »
 */
export function rejetsDePrefacture(numero: string, feux: readonly Feu[], estFacture: boolean): string[] {
  const rouges = feux.filter((feu) => feu.niveau === 2);
  if (rouges.length > 0) return rouges.map((feu) => `Préfacture N ° ${numero}\n${feu.message}`);
  return estFacture ? [`Préfacture N ° ${numero} déjà facturée`] : [];
}

/**
 * [COM-R41] clREJETSIMPORTS.RejetFin (docs/origine/procedures.md l. 973-1016) : SI TableauOccurrence(:ttabelements) > 0
 * → l'état des rejets (Etat_REJETSIMPORTS, « Anomalies de facturation ») est produit et RejetFin renvoie Faux ; sans
 * rejet, rien n'est produit et RejetFin renvoie Vrai. Dans la cible, l'état des rejets est la liste des rejets jointe
 * au refus (verifierAucunRejet) : déduction, aucun état imprimé n'est produit par l'API.
 */
export function rejetFin(rejets: readonly string[]): boolean {
  return rejets.length === 0;
}

/**
 * [COM-R205] SI PAS (MonRejet:Get_Nombre_Rejets() = 0) → avertissement « Présence d'anomalie(s)… Traitement annulé. ».
 * Les rejets (état Etat_REJETSIMPORTS à l'origine, [COM-R41]) suivent le message, une ligne vide les sépare.
 */
export function verifierAucunRejet(rejets: readonly string[]): void {
  if (!rejetFin(rejets)) throw new BusinessError('invalid', [MESSAGE_ANOMALIES, '', ...rejets].join('\n'));
}
