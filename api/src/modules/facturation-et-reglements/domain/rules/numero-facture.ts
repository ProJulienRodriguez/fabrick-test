/*
 * Cl_Facture_entete.Genere_Num_Facture (docs/origine/procedures-4.md l. 2262-2268) et
 * Genere_Num_Compteur (docs/origine/procedures-3.md l. 414-452) :
 *   SI Parametre_Lit("Comptabilité[Préférences]", "Prefixe_Fact") = 1
 *     NUM_FACTURE = Droite(CAMPAGNE, 2) + NumériqueVersChaîne(COMPTEUR_FACTURES + 1, "07d")
 *   SINON NUM_FACTURE = NumériqueVersChaîne(COMPTEUR_FACTURES + 1, "09d")
 * puis, tant qu'une facture porte déjà ce numéro (NUM_FACTURE LIKE '%numéro%'), compteur suivant.
 */

export const PARAMETRE_PREFIXE_FACTURE = { famille: 'Comptabilité[Préférences]', clef: 'Prefixe_Fact' } as const;
/** Rubrique de COMPTEURS (COMPTEURS.COMPTEUR_FACTURES). */
export const COMPTEUR_FACTURES = 'COMPTEUR_FACTURES';

/** Parametre_Lit(…) = 1 : comparaison numérique de WLangage (valeur « 1 », éventuellement entourée d'espaces). */
export function prefixeParCampagne(valeurParametre: string | undefined): boolean {
  const valeur = (valeurParametre ?? '').trim();
  return valeur !== '' && Number(valeur) === 1;
}

/** NumériqueVersChaîne(n, "0<largeur>d") : complété à gauche par des zéros. */
function completer(compteur: string, largeur: number): string {
  return compteur.padStart(largeur, '0');
}

/** Numéro de facture pour la valeur du compteur après incrément. */
export function numeroFacture(compteur: string, campagne: number, avecPrefixeCampagne: boolean): string {
  if (!avecPrefixeCampagne) return completer(compteur, 9);
  return String(campagne).slice(-2) + completer(compteur, 7);
}

/** Contrôle de Genere_Num_Compteur : une facture porte-t-elle déjà ce numéro (LIKE '%numéro%') ? */
export function numeroDejaUtilise(numero: string, numerosExistants: readonly string[]): boolean {
  return numerosExistants.some((existant) => existant.includes(numero));
}
