import { BusinessError } from '../../../../core/errors/business-error';
import { exigerConfirmation } from '../../../../core/confirmation';

/*
 * Fin de campagne (Ecran Principal › Fin de campagne → Menu.Menu_Fin_De_Campagne, source absente :
 * contrôles relevés dans docs/specs/fen_principale.md l. 511-528).
 */

export const MESSAGE_DATE_CLOTURE_PARTS =
  'Veuillez renseigner la date de clôture des parts dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne.';

export const QUESTION_FIN_DE_CAMPAGNE = 'Vous allez effectuer la fin de campagne.\nConfirmez-vous votre choix ?';

export const QUESTION_FIN_DE_CAMPAGNE_IRREVERSIBLE =
  'ATTENTION : 2ème confirmation, ce choix est irréversible.\nVous allez effectuer la fin de campagne.\nConfirmez-vous votre choix ?';

const DATE_WINDEV = /^(\d{4})(\d{2})(\d{2})$/;

/**
 * DateValide d'une date WinDev (AAAAMMJJ, format de stockage des paramètres de type « D » : déduction).
 * Une valeur absente ou vide n'est pas une date valide.
 */
export function estDateValide(valeur: string | undefined): boolean {
  const morceaux = DATE_WINDEV.exec((valeur ?? '').trim());
  if (!morceaux) return false;
  const [annee, mois, jour] = [Number(morceaux[1]), Number(morceaux[2]), Number(morceaux[3])];
  if (annee < 1 || mois < 1 || mois > 12 || jour < 1) return false;
  return jour <= joursDuMois(annee, mois);
}

function joursDuMois(annee: number, mois: number): number {
  if (mois === 2) return estBissextile(annee) ? 29 : 28;
  return [4, 6, 9, 11].includes(mois) ? 30 : 31;
}

function estBissextile(annee: number): boolean {
  return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
}

/**
 * [COM-R183] SI PAS DateValide(dDateCloturePart) → « Veuillez renseigner la date de clôture des parts
 * dans Accueil-->Paramètres-->Préférences avant de procéder à la fin de campagne. »
 */
export function verifierDateCloturePartsRenseignee(valeur: string | undefined): void {
  if (!estDateValide(valeur)) throw new BusinessError('invalid', MESSAGE_DATE_CLOTURE_PARTS);
}

/** [COM-R184] OuiNon(nON, "Vous allez effectuer la fin de campagne.", "Confirmez-vous votre choix ?") = Non → abandon. */
export function exigerPremiereConfirmation(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_FIN_DE_CAMPAGNE);
}

/** [COM-R185] OuiNon(Non, "ATTENTION : 2ème confirmation, ce choix est irréversible.", …) = Non → abandon. */
export function exigerConfirmationIrreversible(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_FIN_DE_CAMPAGNE_IRREVERSIBLE);
}

/** JJ/MM/AAAA : format par défaut de DateVersChaîne. */
export function dateVersChaine(date: Date): string {
  const deux = (n: number): string => String(n).padStart(2, '0');
  return `${deux(date.getDate())}/${deux(date.getMonth() + 1)}/${date.getFullYear()}`;
}

export function questionRecalculEngagement(dureeEngagement: number, dateDuJour: Date): string {
  return (
    "Confirmez-vous le recalcul de la date de fin d'engagement des apporteurs ?\n" +
    `Durée d'engagement : ${dureeEngagement} an(s)\n` +
    `Engagement sera validé au ${dateVersChaine(dateDuJour)}`
  );
}

/**
 * Durée d'engagement lue (entier WinDev : Val de la chaîne, partie entière) ; 0 si illisible.
 */
export function dureeEngagement(valeur: string | undefined): number {
  const nombre = Number.parseFloat((valeur ?? '').trim());
  return Number.isFinite(nombre) ? Math.trunc(nombre) : 0;
}

/**
 * [COM-R187] SI PAS bSilencieux _ET_ OuiNon(Oui, "Confirmez-vous le recalcul de la date de fin d'engagement
 * des apporteurs ?", "Durée d'engagement : " + nDureeEngagement + " an(s)", "Engagement sera validé au " +
 * DateVersChaîne(sDateJour)) = Non → abandon du recalcul.
 * Renvoie vrai si le recalcul est à faire. Une durée < 1 saute le recalcul sans question
 * (Gestion_Apporteurs.RecalculDate_Fin_Engagement, docs/origine/procedures-3.md l. 628-631).
 */
export function exigerConfirmationRecalculEngagement(duree: number, dateDuJour: Date, confirme: boolean): boolean {
  if (duree < 1) return false;
  exigerConfirmation(confirme, questionRecalculEngagement(duree, dateDuJour));
  return true;
}
