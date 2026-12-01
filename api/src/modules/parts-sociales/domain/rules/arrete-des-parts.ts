import { construireMessage } from '../../../../core/formats';
import { BusinessError } from '../../../../core/errors/business-error';
import type { PartsHistoriqueMvt } from '../parts-historique-mvt';
import { dateMouvement, dateVersChaineEnLettres, dateVersChaineJJMMAAAA } from './dates-parts';
import { estValide } from './saisie-mouvement';

/*
 * Écran principal › « Utilitaires parts » › Arrêté des parts sociales (Gestion_Parts_Sociales.Arrete_Parts_Sociales).
 * Le code de la procédure n'est pas dans docs/origine : seules les règles relevées par wdparse sont connues.
 */

/** Message de la cible (absent de l'origine) : date d'arrêté vide ou illisible. */
export const MESSAGE_DATE_ARRETE_INVALIDE = "La date de l'arrêté des parts est invalide.";

/** Date d'arrêté reçue (AAAA-MM-JJ ou AAAAMMJJ) → jour AAAA-MM-JJ, ou refus. */
export function dateArrete(valeur: unknown): string {
  const jour = dateMouvement(valeur);
  if (jour === undefined) throw new BusinessError('invalid', MESSAGE_DATE_ARRETE_INVALIDE);
  return jour;
}

/**
 * [COM-R237] Dialogue("Confirmez-vous l'arrêté des mouvements de parts sociales en date du : %1 ?",
 * DateVersChaîne(dDate, "JJ/MM/AAAA") + " (" + DateVersChaîne(dDate, "Jjjj JJ Mmmm AAAA") + ")") ; réponse 2 → abandon.
 */
export function questionArrete(jour: string): string {
  return construireMessage(
    "Confirmez-vous l'arrêté des mouvements de parts sociales en date du : %1 ?",
    `${dateVersChaineJJMMAAAA(jour)} (${dateVersChaineEnLettres(jour)})`,
  );
}

/**
 * [COM-R238] SI sDateDernierArrete >= dDate → OuiNon(Non, "Le dernier arrété des parts en date du : " +
 * DateVersChaîne(sDateDernierArrete) + " est postérieur à la date selectionnée.", "Confirmez-vous l'arrété des parts au "
 * + DateVersChaîne(dDate)) ; Non → abandon. Borne incluse ; l'arrêté reste possible après confirmation (DEC-41).
 * Renvoie la question à poser, ou undefined si le dernier arrêté est antérieur (ou absent).
 */
export function questionArreteAnterieur(dateDernierArrete: string | undefined, jour: string): string | undefined {
  const dernier = dateMouvement(dateDernierArrete);
  if (dernier === undefined || dernier < jour) return undefined;
  return (
    `Le dernier arrété des parts en date du : ${dateVersChaineJJMMAAAA(dernier)} est postérieur à la date selectionnée.\n` +
    `Confirmez-vous l'arrété des parts au ${dateVersChaineJJMMAAAA(jour)}`
  );
}

/**
 * Traitement de l'arrêté (code d'origine absent ; mise en œuvre standard décidée par le référent) : sont validés tous les
 * mouvements, de tous les apporteurs, dont DATE_MVT est au plus tard la date choisie (borne incluse, comme la fiche
 * l. 893) et qui ne le sont pas encore. Un arrêté antérieur ne dévalide rien. Renvoie les identifiants à valider.
 */
export function mouvementsAValider(mouvements: ReadonlyArray<Partial<PartsHistoriqueMvt>>, jour: string): string[] {
  return mouvements
    .filter((m) => !estValide(m))
    .filter((m) => {
      const date = dateMouvement(m.DATE_MVT);
      return date !== undefined && date <= jour;
    })
    .map((m) => String(m.IDPARTS_HISTORIQUE));
}

/** Valeur écrite dans Parts[Préférences] / DateDernierArrete : date WinDev AAAAMMJJ (forme lue par la fiche). */
export const valeurDateDernierArrete = (jour: string): string => jour.replaceAll('-', '');
