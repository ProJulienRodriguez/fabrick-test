/*
 * Modèle de la page « Compléments » (liste libre des champs complémentaires d'une table, avec l'action
 * « Modifier »), d'après le code d'origine (docs/origine/fen_liste_complements_libre.md : Modifier,
 * AfficherBoutonPrincipale). Fonctions pures ; la lecture des données reprend le modèle de la liste des
 * champs complémentaires (liste-complements.ts), même construction à l'origine.
 */

/** Message d'origine de [PAR-R6] (Modifier), tel quel. */
export const MESSAGE_FICHE_DEJA_OUVERTE = 'Une fiche relative a cette liste est déjà ouverte.';

/** AfficherBoutonPrincipale : « Visualiser » en mode « Visu », sinon « Modifier » ; le bouton reste actif. */
export function libelleBoutonPrincipal(modeAffichage: string): string {
  return modeAffichage === 'Visu' ? 'Visualiser' : 'Modifier';
}

/** Suite donnée à « Modifier » (procédure Modifier). */
export type SuiteModifier = 'rien' | 'ouvrir' | 'deja-ouverte';

/**
 * Modifier : sans enregistrement sélectionné, rien ; fiche pas encore ouverte (FenEtat = Inexistant),
 * elle s'ouvre ; sinon la question [PAR-R6].
 */
export function suiteModifier(enregistrements: string, ficheOuverte: boolean): SuiteModifier {
  if (enregistrements === '') return 'rien';
  // [PAR-R6] sEnregistrement_Selectionnes <> "" ET PAS (FenEtat(sFenetreModif) = Inexistant)
  // → « Une fiche relative a cette liste est déjà ouverte. » (1 Réafficher, 2 Annuler : RETOUR)
  return ficheOuverte ? 'deja-ouverte' : 'ouvrir';
}
