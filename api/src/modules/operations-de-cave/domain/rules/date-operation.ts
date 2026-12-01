/*
 * Lecture de la date et de l'heure d'une opération (DATE_MVT, « AAAA-MM-JJ », « AAAA-MM-JJTHH:MM[:SS[.mmm]] »
 * ou « AAAA-MM-JJ HH:MM… »), sans horloge : équivalents de Datevalide, heureValide, ..PartieDate
 * (« AAAAMMJJ ») et ..PartieHeure (« HHMMSSmmm ») de l'origine.
 */

const CHIFFRES = /^\d+$/;

function nombre(texte: string | undefined, longueur: number): number | undefined {
  if (texte === undefined || texte.length !== longueur || !CHIFFRES.test(texte)) return undefined;
  return Number(texte);
}

function joursDuMois(annee: number, mois: number): number {
  if (mois === 2) return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0 ? 29 : 28;
  return [4, 6, 9, 11].includes(mois) ? 30 : 31;
}

/** ..PartieDate « AAAAMMJJ » si la date est valide (Datevalide), undefined sinon. */
export function partieDate(dateMvt: string | undefined): string | undefined {
  const [a, m, j] = (dateMvt ?? '').slice(0, 10).split('-');
  const annee = nombre(a, 4);
  const mois = nombre(m, 2);
  const jour = nombre(j, 2);
  if (annee === undefined || mois === undefined || jour === undefined) return undefined;
  if (annee < 1 || mois < 1 || mois > 12 || jour < 1 || jour > joursDuMois(annee, mois)) return undefined;
  return `${a}${m}${j}`;
}

/** ..PartieHeure « HHMMSSmmm » si l'heure est valide (heureValide) ; sans heure : « 000000000 ». */
export function partieHeure(dateMvt: string | undefined): string | undefined {
  const texte = dateMvt ?? '';
  let partie = texte.length > 10 ? texte.slice(11) : '';
  if (partie.endsWith('Z')) partie = partie.slice(0, -1);
  if (partie === '') return '000000000';
  const [hms, millis = '000'] = partie.split('.');
  const [h, mi, s = '00'] = (hms ?? '').split(':');
  const heures = nombre(h, 2);
  const minutes = nombre(mi, 2);
  const secondes = nombre(s, 2);
  const ms = CHIFFRES.test(millis) ? millis.padEnd(3, '0').slice(0, 3) : undefined;
  if (heures === undefined || minutes === undefined || secondes === undefined || ms === undefined) return undefined;
  if (heures > 23 || minutes > 59 || secondes > 59) return undefined;
  return `${h}${mi}${s}${ms}`;
}

/** Année et mois « AAAAMM » de la date d'opération (m_AAAAMM, déduit de DATE_MVT), '' si la date est invalide. */
export function aaaammDe(dateMvt: string | undefined): string {
  return partieDate(dateMvt)?.slice(0, 6) ?? '';
}

/** DateVersChaîne(« AAAAMMJJ », "JJ/MM") ; '' si la chaîne n'a pas 8 caractères. */
export function jourMois(aaaammjj: string | undefined): string {
  const texte = aaaammjj ?? '';
  return texte.length < 8 ? '' : `${texte.slice(6, 8)}/${texte.slice(4, 6)}`;
}
