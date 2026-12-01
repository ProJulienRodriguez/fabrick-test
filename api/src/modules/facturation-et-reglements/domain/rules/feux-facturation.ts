import { BusinessError } from '../../../../core/errors/business-error';
import type { Feu } from './controle-prefacture';

/*
 * Fiche préfacture.Edition_facture (docs/origine/fiche_prefactures_entetes.md l. 2533-2542) :
 *   MaPrefacture:Controle_Prefacture()
 *   SI PAS FeuxTricolores.Controle_Feux(Faux, Faux) ALORS Actualiser_Feux() ; retour
 * Gestion_FeuxTricolores.Controle_Feux (docs/origine/procedures-4.md l. 938-959), non silencieux :
 * rouge → info « Il y a des erreurs bloquantes. » et refus ; orange → OuiNon « Il y a des avertissements.↵Valider ? ».
 */

export const MESSAGE_ERREURS_BLOQUANTES = 'Il y a des erreurs bloquantes.';
export const QUESTION_AVERTISSEMENTS = 'Il y a des avertissements.\nValider ?';
/** Code de la confirmation des avertissements (feux orange), comme le lot des opérations de cave. */
export const CODE_AVERTISSEMENTS = 'avertissements_a_confirmer';

/**
 * [FR-R6] SI PAS FeuxTricolores.Controle_Feux(Faux, Faux) → l'édition de la facture s'arrête.
 * [FR-R6] même condition dans Valide_Prefacture de la fiche
 * (docs/origine/fiche_prefactures_entetes.md l. 1129-1140) : SI PAS Controle_Feux(Faux, Faux) → renvoie Faux. Dans L8,
 * elle garde Genere_Facture (« Edition facture ») ; l'enregistrement de PREFACTURES_ENTETES appartient au socle (L0).
 * Rouge : 400, « Il y a des erreurs bloquantes. » suivi des messages des feux rouges (Actualiser_Feux les affiche).
 * Orange non confirmé : 409 `avertissements_a_confirmer` avec la question d'origine.
 */
export function exigerFeuxPourFacturation(feux: readonly Feu[], avertissementsConfirmes: boolean): void {
  const rouges = feux.filter((feu) => feu.niveau === 2);
  if (rouges.length > 0) {
    throw new BusinessError('invalid', [MESSAGE_ERREURS_BLOQUANTES, ...rouges.map((feu) => feu.message)].join('\n'));
  }
  if (feux.length > 0 && !avertissementsConfirmes) throw new BusinessError('conflict', QUESTION_AVERTISSEMENTS, CODE_AVERTISSEMENTS);
}

/**
 * Controle_Feux(Vrai) (silencieux, orange admis) : utilisé par Genere_Facture et par le passage en lot (CO-FA-02).
 * Vrai s'il n'y a aucun feu rouge.
 */
export function feuxSansRouge(feux: readonly Feu[]): boolean {
  return !feux.some((feu) => feu.niveau === 2);
}
