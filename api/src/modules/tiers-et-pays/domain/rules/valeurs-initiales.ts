import type { FicheTiers } from '../fiches-tiers';

/*
 * Fiche client et Fiche transporteur, ouverture en création : le pays proposé est « FRA ».
 * Origine : Fiche client.RADAffiche_Local (docs/origine/fiche_clients.md l. 773-777) et
 * Fiche transporteur.RADAffiche_Local (docs/origine/fiche_transporteurs.md l. 773-777) :
 *   SI gclFiche:sRenvoyerModeFenetre() ~~ "creation" ALORS PAYS="FRA"
 * Fiche courtier et Fiche fournisseur n'ont pas de RADAffiche_Local (ni de colonne PAYS).
 * La règle d'origine ne porte pas d'identifiant.
 */

/** Code du pays proposé à la création (valeur d'origine). */
export const PAYS_PROPOSE_EN_CREATION = 'FRA';

/** Valeurs proposées à l'ouverture d'une fiche en création ; l'utilisateur peut les changer. */
export function valeursInitialesCreation(fiche: FicheTiers): Readonly<Record<string, string>> {
  if (fiche === 'clients' || fiche === 'transporteurs') return { PAYS: PAYS_PROPOSE_EN_CREATION };
  return {};
}
