/* Formats d'affichage communs : un montant, un nombre ou une date s'affichent partout pareil. */

const MONTANT = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const NOMBRE = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });

/** Montant en euros : « 1 234,56 € » ; vide pour une valeur absente. */
export function formatMontant(valeur: number | null | undefined): string {
  return typeof valeur === 'number' && Number.isFinite(valeur) ? MONTANT.format(valeur) : '';
}

/** Nombre : « 1 234,5 » ; vide pour une valeur absente. */
export function formatNombre(valeur: number | null | undefined): string {
  return typeof valeur === 'number' && Number.isFinite(valeur) ? NOMBRE.format(valeur) : '';
}

/** Date « JJ/MM/AAAA » depuis « AAAA-MM-JJ » (ou une date ISO complète) ; vide sinon. */
export function formatDate(valeur: string | null | undefined): string {
  const jour = /^(\d{4})-(\d{2})-(\d{2})/.exec(valeur ?? '');
  return jour ? `${jour[3]}/${jour[2]}/${jour[1]}` : '';
}
