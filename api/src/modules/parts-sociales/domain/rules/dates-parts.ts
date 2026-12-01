/*
 * Dates des mouvements de parts : jour au format AAAA-MM-JJ, lu depuis une date de la base, une date saisie
 * (AAAA-MM-JJ…) ou une date WinDev (AAAAMMJJ…, valeur des paramètres) ; et formats d'affichage de DateVersChaîne.
 * Calendrier calculé sans horloge (aucune construction de date dans le domaine).
 */

const ISO = /^(\d{4})-(\d{2})-(\d{2})/;
const WINDEV = /^(\d{4})(\d{2})(\d{2})/;

const deux = (n: number): string => String(n).padStart(2, '0');

const bissextile = (annee: number): boolean => (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;

function joursDuMois(annee: number, mois: number): number {
  if (mois === 2) return bissextile(annee) ? 29 : 28;
  return [4, 6, 9, 11].includes(mois) ? 30 : 31;
}

function jourValide(annee: number, mois: number, jour: number): string | undefined {
  if (mois < 1 || mois > 12 || jour < 1 || jour > joursDuMois(annee, mois)) return undefined;
  return `${String(annee).padStart(4, '0')}-${deux(mois)}-${deux(jour)}`;
}

/** Jour AAAA-MM-JJ d'une date (base, saisie ou paramètre WinDev) ; undefined si vide ou illisible. */
export function dateMouvement(valeur: unknown): string | undefined {
  if (valeur instanceof Date) {
    return Number.isNaN(valeur.getTime()) ? undefined : jourValide(valeur.getFullYear(), valeur.getMonth() + 1, valeur.getDate());
  }
  const texte = String(valeur ?? '').trim();
  const lu = ISO.exec(texte) ?? WINDEV.exec(texte);
  return lu ? jourValide(Number(lu[1]), Number(lu[2]), Number(lu[3])) : undefined;
}

/** DateVersChaîne(date) (masque par défaut) et DateVersChaîne(date, "JJ/MM/AAAA") : AAAA-MM-JJ → JJ/MM/AAAA. */
export function dateVersChaineJJMMAAAA(jour: string): string {
  const [annee, mois, j] = jour.split('-');
  return `${j}/${mois}/${annee}`;
}

const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

/** Jour de la semaine (0 = dimanche), méthode de Sakamoto. */
function jourDeLaSemaine(annee: number, mois: number, jour: number): number {
  const decalages = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  const a = mois < 3 ? annee - 1 : annee;
  return (a + Math.floor(a / 4) - Math.floor(a / 100) + Math.floor(a / 400) + decalages[mois - 1] + jour) % 7;
}

/** DateVersChaîne(date, "Jjjj JJ Mmmm AAAA") : jour et mois en lettres, initiale en capitale (ex. « Mardi 30 Septembre 2025 »). */
export function dateVersChaineEnLettres(jour: string): string {
  const [annee, mois, j] = jour.split('-').map(Number);
  return `${JOURS[jourDeLaSemaine(annee, mois, j)]} ${deux(j)} ${MOIS[mois - 1]} ${annee}`;
}
