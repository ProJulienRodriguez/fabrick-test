import type { ValeurEntiere } from './valeurs';

/*
 * Questions Oui/Non (ouinon(non, …)) posées avant une suppression ou une réinitialisation dans les grilles de
 * saisie en masse. Réponse Non par défaut : rien n'est fait tant que l'appelant n'a pas confirmé (core/confirmation.ts).
 */

const texte = (valeur: ValeurEntiere | string | undefined): string => (valeur === null || valeur === undefined ? '' : String(valeur));

/** ZI_COLLECTE.Supp_COLLECTE (Clic) : question d'origine (docs/origine/zi_collecte.md l. 415). */
export function questionSuppressionCollecte(raisonSociale: string | undefined, campagne: ValeurEntiere): string {
  return `Confirmez-vous la suppression de la ligne de collecte de ${texte(raisonSociale)} campagne : ${texte(campagne)} ?`;
}

/** ZI_DR_SV8.Supp_DECLARATION (Clic) : question d'origine (docs/origine/zi_dr_sv8.md l. 1288). */
export function questionSuppressionDeclaration(raisonSociale: string | undefined, campagne: ValeurEntiere): string {
  return `Confirmez-vous la suppression de la ligne de déclaration de ${texte(raisonSociale)} campagne : ${texte(campagne)} ?`;
}

/** ZI_DR_SV8.RAZ_SV8_APPORTEUR (bSilencieux = Faux) : question d'origine (docs/origine/zi_dr_sv8.md l. 248). */
export function questionReinitialisationSv8(libelleZone: string | undefined, campagne: ValeurEntiere): string {
  return `Confirmez-vous la réinitialisation du SV8 sur la zone : ${texte(libelleZone)} pour la campagne : ${texte(campagne)} ?`;
}
