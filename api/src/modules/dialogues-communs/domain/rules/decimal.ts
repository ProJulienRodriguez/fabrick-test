import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../../core/persistence/refus-base';

/*
 * Calcul décimal exact pour les volumes, taux, alcools et montants (NUMERIC(24,6), DEC-33) : valeurs mises à
 * l'échelle de 10^6 dans des entiers (bigint), sans arrondi ajouté hors des Arrondi() de l'origine. Le résultat
 * est rendu en chaîne à 6 décimales, comme la base le renvoie.
 * Arrondi(x, n) de WLanguage : au plus proche, la moitié s'éloignant de zéro (déduction, à confirmer par l'expert WinDev).
 */

const ECHELLE = 6;
const FACTEUR = 10n ** BigInt(ECHELLE);
const FORMAT_DECIMAL = /^(-?)(\d*)(?:\.(\d*))?$/;

/** Valeur décimale reçue : nombre, chaîne de la base (« 12.500000 ») ou vide (0). */
export type ValeurDecimale = string | number | null | undefined;

function depuisTexte(texte: string): bigint {
  const morceaux = FORMAT_DECIMAL.exec(texte);
  const partieEntiere = morceaux?.[2] ?? '';
  const partieDecimale = morceaux?.[3] ?? '';
  if (!morceaux || (partieEntiere === '' && partieDecimale === '')) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
  const chiffres = partieDecimale.padEnd(ECHELLE + 1, '0');
  const absolu = BigInt(`${partieEntiere || '0'}${chiffres.slice(0, ECHELLE)}`) + (Number(chiffres[ECHELLE]) >= 5 ? 1n : 0n);
  return morceaux[1] === '-' ? -absolu : absolu;
}

/** Valeur mise à l'échelle de 10^6 (0 pour une valeur vide). */
export function versEchelle(valeur: ValeurDecimale): bigint {
  if (valeur === null || valeur === undefined || valeur === '') return 0n;
  if (typeof valeur === 'number') {
    if (!Number.isFinite(valeur)) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return depuisTexte(valeur.toFixed(ECHELLE));
  }
  return depuisTexte(valeur.trim());
}

/** Chaîne à 6 décimales d'une valeur mise à l'échelle de 10^6. */
export function versTexte(echelle: bigint): string {
  const absolu = echelle < 0n ? -echelle : echelle;
  const entier = absolu / FACTEUR;
  const decimales = (absolu % FACTEUR).toString().padStart(ECHELLE, '0');
  return `${echelle < 0n ? '-' : ''}${entier.toString()}.${decimales}`;
}

/** Quotient entier de n par d, arrondi au plus proche (la moitié s'éloigne de zéro). */
function diviserArrondi(n: bigint, d: bigint): bigint {
  const quotient = n / d;
  const reste = n % d;
  const resteDouble = (reste < 0n ? -reste : reste) * 2n;
  if (resteDouble < (d < 0n ? -d : d)) return quotient;
  return n < 0n !== d < 0n ? quotient - 1n : quotient + 1n;
}

/** Arrondi(a × b, decimales) de l'origine, en chaîne à 6 décimales (decimales entre 0 et 6). */
export function produitArrondi(a: ValeurDecimale, b: ValeurDecimale, decimales: number): string {
  const produit = versEchelle(a) * versEchelle(b);
  const arrondi = diviserArrondi(produit, 10n ** BigInt(2 * ECHELLE - decimales));
  return versTexte(arrondi * 10n ** BigInt(ECHELLE - decimales));
}

/** a − b, exact. */
export function difference(a: ValeurDecimale, b: ValeurDecimale): string {
  return versTexte(versEchelle(a) - versEchelle(b));
}

/** Somme exacte des valeurs. */
export function somme(valeurs: readonly ValeurDecimale[]): string {
  return versTexte(valeurs.reduce<bigint>((total, valeur) => total + versEchelle(valeur), 0n));
}

/** Division(a, b) de WLanguage : 0 si le diviseur est nul (déduction : la fonction évite la division par zéro), 6 décimales. */
export function quotient(a: ValeurDecimale, b: ValeurDecimale): string {
  const diviseur = versEchelle(b);
  if (diviseur === 0n) return versTexte(0n);
  return versTexte(diviserArrondi(versEchelle(a) * FACTEUR, diviseur));
}

/** La valeur est-elle nulle (0, vide) ? */
export function estNul(valeur: ValeurDecimale): boolean {
  return versEchelle(valeur) === 0n;
}
