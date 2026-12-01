/*
 * Outils de mois (AAAAMM) communs aux règles de la DRM : fonctions pures, sans horloge.
 */

const NOMS_DE_MOIS = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;

/**
 * NuméroDeMoisVersLettre : nom du mois en français, en minuscules. Déduction : Controle_DRM met lui-même la première
 * lettre en majuscule (procedures-3.md l. 1368-1369), le nom rendu est donc en minuscules (même lecture que le module
 * operations-de-cave, message [COM-R107]). Mois hors 1..12 : chaîne vide.
 */
export function nomDuMois(mois: number): string {
  return NOMS_DE_MOIS[mois - 1] ?? '';
}

/** Majuscule(sMois[[1]]) : première lettre en majuscule. */
export function avecMajuscule(texte: string): string {
  return texte === '' ? texte : texte.charAt(0).toUpperCase() + texte.slice(1);
}

/** val() de WinDev : nombre lu, 0 s'il n'est pas lisible. */
export function valeurNumerique(valeur: unknown): number {
  if (typeof valeur === 'number') return Number.isFinite(valeur) ? valeur : 0;
  if (typeof valeur !== 'string') return 0;
  const lu = Number.parseInt(valeur.trim(), 10);
  return Number.isFinite(lu) ? lu : 0;
}

/** Année (Gauche(s, 4)) et mois (Droite(s, 2)) d'une chaîne AAAAMM. */
export function anneeEtMois(aaaamm: string): { annee: number; mois: number } {
  return { annee: valeurNumerique(aaaamm.slice(0, 4)), mois: valeurNumerique(aaaamm.slice(-2)) };
}

/** dDate..Année + NumériqueVersChaîne(dDate..Mois, "02d"), après un décalage de `decalage` mois (dDate..Mois++ / --). */
export function aaaammDecale(annee: number, mois: number, decalage: number): string {
  const rang = annee * 12 + (mois - 1) + decalage;
  const nouvelleAnnee = Math.floor(rang / 12);
  const nouveauMois = rang - nouvelleAnnee * 12 + 1;
  return `${nouvelleAnnee}${String(nouveauMois).padStart(2, '0')}`;
}

/** Nombre de jours du mois (calendrier grégorien). */
export function joursDansMois(annee: number, mois: number): number {
  if (mois === 2) return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0 ? 29 : 28;
  return [4, 6, 9, 11].includes(mois) ? 30 : 31;
}

const deuxChiffres = (n: number): string => String(n).padStart(2, '0');

/** Date-heure texte AAAA-MM-JJTHH:MM:SS une seconde plus tôt (DATE_MVT − 1 ms, à la précision de la seconde). */
export function secondeAvant(dateHeure: string): string {
  const [date = '', heure = '00:00:00'] = dateHeure.split('T');
  const [a = 0, mo = 1, j = 1] = date.split('-').map(Number);
  const [h = 0, mi = 0, s = 0] = heure.split(':').map(Number);
  let total = ((h * 60 + mi) * 60 + s) - 1;
  let [annee, mois, jour] = [a, mo, j];
  if (total < 0) {
    total += 24 * 3600;
    jour -= 1;
    if (jour === 0) {
      [annee, mois] = mois === 1 ? [annee - 1, 12] : [annee, mois - 1];
      jour = joursDansMois(annee, mois);
    }
  }
  const hh = Math.floor(total / 3600);
  const mm = Math.floor((total % 3600) / 60);
  return `${annee}-${deuxChiffres(mois)}-${deuxChiffres(jour)}T${deuxChiffres(hh)}:${deuxChiffres(mm)}:${deuxChiffres(total % 60)}`;
}

/** NuméroDeMoisVersLettre(mois) + " " + année, pour une chaîne AAAAMM. */
export function libelleDuMois(aaaamm: string): string {
  const { annee, mois } = anneeEtMois(aaaamm);
  return `${nomDuMois(mois)} ${annee}`;
}
