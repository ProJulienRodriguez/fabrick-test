import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Fiche campagne › OK (F5), Nouveau (Ins.) : contrôle des champs obligatoires avant l'enregistrement.
 * Origine : Fiche campagne.Controle_Fiche_Local (docs/origine/fiche_campagnes.md, l. 16) appelle
 * gclFiche:Controle_Champ_Obligatoire_Unitaire(CAMPAGNE, CAMPAGNE, …) (WCP2_CWDFiche_Sur_Modele,
 * docs/origine/procedures-2.md l. 1785-1850) ; le message est celui de Controle_Champ_Obligatoire
 * (docs/origine/procedures-4.md l. 1437-1450, règle l. 20). La règle d'origine ne porte pas d'identifiant.
 */

/** Message d'origine (Controle_Champ_Obligatoire, l. 20 : Erreur(::sModule, "Saisie de la fiche incorrecte.", "Les champs * sont obligatoires.")). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/**
 * Controle_Champ_Obligatoire_Unitaire, rubrique numérique (CAMPAGNES.CAMPAGNE, entier) : la saisie est
 * manquante quand `Val(saisie) = 0` (« pas <=0 mais =0 »). `Val` d'un texte non numérique vaut 0.
 */
export function campagneManquante(saisie: unknown): boolean {
  if (saisie === null || saisie === undefined || typeof saisie === 'boolean') return true;
  const valeur = Number(String(saisie).trim());
  return Number.isNaN(valeur) || valeur === 0;
}

/** Lève l'erreur de saisie d'origine quand la campagne (champ « * Campagne : ») n'est pas renseignée. */
export function verifierCampagneRenseignee(saisie: unknown): void {
  if (campagneManquante(saisie)) throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}
