/* Formats d'affichage communs : un montant, un nombre ou une date s'affichent partout pareil. */

const MONTANT = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const NOMBRE = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
const NOMBRES_FIXES = new Map<number, Intl.NumberFormat>();

function estNombre(valeur: number | null | undefined): valeur is number {
  return typeof valeur === 'number' && Number.isFinite(valeur);
}

/** Format à décimales fixes (volumes, degrés : « 248,50 »), gardé une fois créé. */
function nombreFixe(decimales: number): Intl.NumberFormat {
  let format = NOMBRES_FIXES.get(decimales);
  if (!format) {
    format = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
    NOMBRES_FIXES.set(decimales, format);
  }
  return format;
}

/** Montant en euros : « 1 234,56 € » ; vide pour une valeur absente. */
export function formatMontant(valeur: number | null | undefined): string {
  return estNombre(valeur) ? MONTANT.format(valeur) : '';
}

/** Texte décimal tel que l'API le renvoie (« 10.500000 », « -3 ») : chiffres, point décimal facultatif. */
const TEXTE_DECIMAL = /^-?\d+(?:\.\d+)?$/;

/** Nombre lu depuis un nombre ou un texte décimal valide ; `undefined` pour toute autre valeur. */
function versNombre(valeur: number | string | null | undefined): number | undefined {
  if (typeof valeur === 'string') {
    const texte = valeur.trim();
    return TEXTE_DECIMAL.test(texte) ? Number(texte) : undefined;
  }
  return estNombre(valeur) ? valeur : undefined;
}

/**
 * Nombre (ou texte décimal de l'API, « 10.500000 ») : « 1 234,5 » (au plus deux décimales) ; avec
 * `decimales`, exactement ce nombre de décimales (« 248,50 ») ; vide pour une valeur absente ou un autre texte.
 */
export function formatNombre(valeur: number | string | null | undefined, decimales?: number): string {
  const nombre = versNombre(valeur);
  if (nombre === undefined) return '';
  return decimales === undefined ? NOMBRE.format(nombre) : nombreFixe(decimales).format(nombre);
}

/** Date « JJ/MM/AAAA » depuis « AAAA-MM-JJ » (ou une date ISO complète) ; vide sinon. */
export function formatDate(valeur: string | null | undefined): string {
  const jour = /^(\d{4})-(\d{2})-(\d{2})/.exec(valeur ?? '');
  return jour ? `${jour[3]}/${jour[2]}/${jour[1]}` : '';
}

/** Date et heure « JJ/MM/AAAA HH:MM » depuis une date ISO complète ; la date seule sans heure ; vide sinon. */
export function formatDateHeure(valeur: string | null | undefined): string {
  const date = formatDate(valeur);
  const heure = /^\d{4}-\d{2}-\d{2}[T ](\d{2}):(\d{2})/.exec(valeur ?? '');
  if (!date || !heure) return date;
  return `${date} ${heure[1]}:${heure[2]}`;
}

/** Date saisie « JJ/MM/AAAA » rendue en « AAAA-MM-JJ » (pour l'API ou un champ `type="date"`) ; vide sinon. */
export function dateIso(valeur: string | null | undefined): string {
  const jour = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((valeur ?? '').trim());
  return jour ? `${jour[3]}-${jour[2]}-${jour[1]}` : '';
}
