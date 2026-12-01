import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Gestion_Stocks.Recalcule_Stocks(sDateHeureRecalcul, bSilencieux = Faux), lancé à la demande de l'utilisateur
 * (Menu.Menu_Recalcul_Stocks, docs/origine/procedures-4.md l. 1243 ; source de l'appelant absente).
 * Partie écrite (HSupprimeTout puis HAjoute, [COM-R108]) : recalcul-stocks.ts.
 */

/** Info de fin (l. 1342) : SI bSilencieux = Faux ALORS Info("Opération de recalcul terminée"). */
export const MESSAGE_RECALCUL_TERMINE = 'Opération de recalcul terminée';

/** HBloqueFichier(STOCKS_PRODUITS, hBlocageEcriture) en échec et HErreurBlocage() (l. 1287-1293). */
export const MESSAGE_STOCKS_EN_COURS = 'Un autre poste est en cours de traitement sur les stocks, opération abandonnée';

const DATE_HEURE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}):(\d{2}))?/;
const deux = (v: number): string => String(v).padStart(2, '0');

/**
 * DateHeure_Vers_Chaine(sDateHeure, "JJ/MM/AAAA", "HH:MM:SS") (procedures-3.md l. 83-95) : date et heure séparées
 * par une espace ; une date ou une heure invalide renvoie "" (QUAND EXCEPTION … FAIRE rien).
 */
export function dateHeureVersChaine(sDateHeure: string): string {
  const m = DATE_HEURE.exec(sDateHeure);
  if (!m) return '';
  const [annee, mois, jour, heure, minute, seconde] = [m[1], m[2], m[3], m[4] ?? '0', m[5] ?? '0', m[6] ?? '0'].map(Number);
  const date = new Date(Date.UTC(annee, mois - 1, jour));
  const dateValide = date.getUTCFullYear() === annee && date.getUTCMonth() === mois - 1 && date.getUTCDate() === jour;
  const heureValide = heure < 24 && minute < 60 && seconde < 60;
  if (!dateValide || !heureValide) return '';
  return `${deux(jour)}/${deux(mois)}/${annee} ${deux(heure)}:${deux(minute)}:${deux(seconde)}`;
}

/** Date-heure du recalcul : `affichee` (sDateHeure, pour la question) et `borne` (dDateHeure, PSTOCK_AU et PINVENTAIRE_AU). */
export interface DateHeureRecalcul {
  affichee: string;
  borne: string | undefined;
}

/**
 * l. 1266-1271 : SI sDateHeureRecalcul = "" ALORS dDateHeure..PartieDate = gDate ; sDateHeure = dDateHeure SINON
 * sDateHeure = sDateHeureRecalcul (dDateHeure n'est pas affecté).
 * Déductions, à valider : gDate est la date du jour de l'horloge du cœur (`aujourdhui`) ; dDateHeure non affecté est
 * une date-heure vide (même lecture que la suppression d'un inventaire, DECISIONS.md : « aucune borne haute »), d'où
 * une partie heure à 00:00:00 quand seule sa partie date est affectée.
 */
export function dateHeureDeRecalcul(sDateHeureRecalcul: string | undefined, aujourdhui: Date): DateHeureRecalcul {
  if (sDateHeureRecalcul === undefined || sDateHeureRecalcul === '') {
    const jour = `${aujourdhui.getFullYear()}-${deux(aujourdhui.getMonth() + 1)}-${deux(aujourdhui.getDate())}T00:00:00`;
    return { affichee: jour, borne: jour };
  }
  return { affichee: sDateHeureRecalcul, borne: undefined };
}

/** Question de la l. 1276 : « Confirmez-vous le recalcul des stocks au : %1 ». */
export function questionRecalcul(sDateHeure: string): string {
  return `Confirmez-vous le recalcul des stocks au : ${dateHeureVersChaine(sDateHeure)}`;
}

/**
 * [COM-R232] SI bSilencieux = Faux ET Dialogue("Confirmez-vous le recalcul des stocks au : %1", …) = 2 → RETOUR
 * (procedures-4.md l. 1239, 1273-1284) : sans Oui, rien n'est recalculé (409 « confirmation_requise »).
 */
export function exigerConfirmationRecalcul(confirme: boolean, sDateHeure: string): void {
  exigerConfirmation(confirme, questionRecalcul(sDateHeure));
}

/** l. 1287-1293 : verrou d'écriture de STOCKS_PRODUITS refusé → 409 avec le message d'origine, rien n'est écrit. */
export function verifierStocksDisponibles(verrouObtenu: boolean): void {
  if (!verrouObtenu) throw new BusinessError('conflict', MESSAGE_STOCKS_EN_COURS);
}
