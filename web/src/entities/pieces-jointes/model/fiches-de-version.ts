import type { FicheDeVersion } from './fiche-de-version';

/**
 * ListeTrie(listefvl, faux) (Fiches de version logiciel.ChargeFICFVL) : ordre décroissant des noms. L'API renvoie
 * déjà la liste triée ; l'écran la garde dans cet ordre quelle que soit la source.
 */
export function trierFichesDeVersion(fiches: readonly FicheDeVersion[]): FicheDeVersion[] {
  return [...fiches].sort((a, b) => b.nom.localeCompare(a.nom, 'fr'));
}
