/*
 * Gestion_DRM.Controle_DepotDRM(sAAAAMM, bSilencieux, sDateDernierDepot) (docs/origine/procedures-2.md l. 806) :
 * sDRMDEPOTAAMM = Parametre_Lit("Dossier[Options]", "DRMDEPOTAAAAMM") ; vide → Vrai ; sinon Faux si le dernier dépôt
 * est postérieur ou égal au mois testé (comparaison de chaînes AAAAMM). Le dernier dépôt est rendu à l'appelant.
 */

export const FAMILLE_OPTIONS = 'Dossier[Options]';
export const CLEF_DEPOT_DRM = 'DRMDEPOTAAAAMM';

/** Vrai si le mois `aaaamm` peut encore être modifié (DRM non déposée pour ce mois). */
export function controleDepotDrm(dernierDepotAAAAMM: string | undefined, aaaamm: string): boolean {
  const depot = dernierDepotAAAAMM ?? '';
  return depot === '' || !(depot >= aaaamm);
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** DateVersChaîne(sAAAAMM + "01", "MMMM AAAA") : mois en lettres (minuscules, français) puis l'année ; mois hors 1..12 : ''. */
export function moisEtAnnee(aaaamm: string): string {
  const mois = MOIS[Number(aaaamm.slice(4, 6)) - 1] ?? '';
  return `${mois} ${aaaamm.slice(0, 4)}`;
}

/** sDatePremierSel[[ à 6]] : AAAAMM d'une date (AAAA-MM-JJ ou AAAAMMJJ) ; '' si la date n'est pas valide. */
export function aaaammDeDate(date: string | null | undefined): string {
  const chiffres = (date ?? '').replace(/-/g, '').slice(0, 8);
  return /^\d{8}$/.test(chiffres) ? chiffres.slice(0, 6) : '';
}
