import { BusinessError } from '../../../../core/errors/business-error';
import { entier, type ValeurEntiere } from './valeurs';

/*
 * Saisie de la campagne dans les grilles de saisie en masse : ZI_DR_SV8 et ZI_COLLECTE, colonne CAMPAGNE
 * (docs/origine/zi_dr_sv8.md l. 1069-1111, docs/origine/zi_collecte.md l. 256-298).
 */

/**
 * Message de la cible, absent de l'origine : à l'origine, RepriseSaisie(Campagne) ramène le curseur dans la
 * colonne sans message (commentaire d'origine : « moins de 4 chiffre erreur de saisie »).
 */
export const MESSAGE_CAMPAGNE_SUR_4_CHIFFRES = 'La campagne doit comporter 4 chiffres.';

/**
 * CAMPAGNE › Sortie du champ : SI PAS (CAMPAGNE = 0) ET CAMPAGNE < 1000 → RepriseSaisie (la ligne n'est pas enregistrée).
 * CAMPAGNE = 0 n'est pas refusée : la ligne est retirée (voir `campagneRetireLaLigne`).
 */
export function verifierCampagneSaisie(campagne: ValeurEntiere): void {
  const valeur = entier(campagne);
  if (valeur !== 0 && valeur < 1000) throw new BusinessError('invalid', MESSAGE_CAMPAGNE_SUR_4_CHIFFRES);
}

/** CAMPAGNE › Sortie du champ : SI CAMPAGNE = 0 → la ligne est supprimée (et sa ligne de table si elle existe). */
export function campagneRetireLaLigne(campagne: ValeurEntiere): boolean {
  return entier(campagne) === 0;
}

/**
 * CAMPAGNE › Entrée dans le champ : SI IDDECLARATION_RECOLTE > 0 (ou IDBASE_PAIEMENT_COLLECTE > 0) → RepriseSaisie :
 * la campagne d'une ligne déjà enregistrée ne se modifie pas ; celle de la ligne enregistrée est gardée.
 */
export function campagneRetenue(campagneEnregistree: ValeurEntiere | undefined, campagneSaisie: ValeurEntiere, ligneExistante: boolean): number {
  return ligneExistante ? entier(campagneEnregistree) : entier(campagneSaisie);
}
