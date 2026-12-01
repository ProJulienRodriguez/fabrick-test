import { estNul, produitArrondi, quotient, type ValeurDecimale } from './decimal';

/*
 * Calculs des grilles de saisie en masse (ZI_COLLECTE, ZI_DR_SV8), faits à l'origine à la sortie des colonnes
 * et recopiés ici avant l'enregistrement.
 */

/**
 * ZI_COLLECTE › ALCOOL et TARIF (sortie du champ) : MONTANT = Arrondi(ALCOOL * TARIF, 2)
 * (docs/origine/zi_collecte.md l. 302-326).
 */
export function montantCollecte(alcool: ValeurDecimale, tarif: ValeurDecimale): string {
  return produitArrondi(alcool, tarif, 2);
}

/**
 * ZI_DR_SV8 › VOLUME et TAUX (sortie du champ) : SI TAUX <> 0 ALORS ALCLIV = Arrondi(VOLUME * TAUX, 2) ;
 * ALCLIV (entrée dans le champ) : SI taux <> 0 → RepriseSaisie(TAUX), l'alcool n'est saisi que sans taux
 * (docs/origine/zi_dr_sv8.md l. 878-920). Rend l'alcool à livrer retenu.
 */
export function alcoolALivrer(volume: ValeurDecimale, taux: ValeurDecimale, alcoolSaisi: ValeurDecimale): ValeurDecimale {
  return estNul(taux) ? alcoolSaisi : produitArrondi(volume, taux, 2);
}

/**
 * ZI_DR_SV8.MAJ_TAUX_SV8 (choix du produit ou de la zone d'une ligne SV8) : SI nIDSV8_PRODUIT > 0 ET nIDZONE_VITICOLE > 0
 * ALORS TAUX = 0, puis TAUX = SV8_ZONE_VITICOLE_PRODUIT.TAUX s'il est trouvé ; sinon le taux de la ligne est gardé
 * (docs/origine/zi_dr_sv8.md l. 557-593). `tauxTrouve` : taux de SV8_ZONE_VITICOLE_PRODUIT, absent si non trouvé.
 */
export function tauxDeLaLigne(idZone: number, idProduit: number, tauxTrouve: ValeurDecimale, tauxActuel: ValeurDecimale): ValeurDecimale {
  if (idProduit <= 0 || idZone <= 0) return tauxActuel;
  return tauxTrouve ?? 0;
}

/** ZI_DR_SV8.CALCUL_RENDEMENT : RENDEMENT = Division(VOLUME, SURFACE) (docs/origine/zi_dr_sv8.md l. 528-553). */
export function rendementHlHa(volume: ValeurDecimale, surface: ValeurDecimale): string {
  return quotient(volume, surface);
}

/** ZI_DR_SV8.AFFICHE_DR et CALCUL_RENDEMENT : POIDSESTIME = Arrondi(VOLUME * npoids_estimé) (sans décimale). */
export function poidsEstime(volume: ValeurDecimale, rendementPrevisionnel: number): string {
  return produitArrondi(volume, rendementPrevisionnel, 0);
}
