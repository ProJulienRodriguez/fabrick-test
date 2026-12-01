/*
 * Vérification du modèle de la liste et de la fiche des libellés des mouvements
 * (docs/origine/table_parts_libelle_mvt.md, docs/origine/fiche_parts_libelle_mvt.md).
 * L'interface n'a pas de lanceur de tests : ce fichier est vérifié par les types ; `verifierLibellesMouvements()`
 * lève une erreur au premier cas faux.
 */
import { AUCUNE_LIGNE, MESSAGE_CHAMPS_OBLIGATOIRES, choisisDansLOrdre, controlerFicheLibelleMouvement, deciderOuverture, trierLibellesMouvements } from './libelles-mouvements';

function verifier(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Cas faux : ${titre}`);
}

export function verifierLibellesMouvements(): void {
  const sansLigne = deciderOuverture(0);
  verifier(sansLigne.nature === 'erreur' && sansLigne.message === AUCUNE_LIGNE, '[PS-R14] aucune ligne sélectionnée : message d\'origine');
  verifier(deciderOuverture(999).nature === 'ouvrir', '[PS-R15] 999 lignes : ouverture directe');
  verifier(deciderOuverture(1000).nature === 'question', '[PS-R15] 1000 lignes : question');

  verifier(controlerFicheLibelleMouvement({ CODE: 'LIB', LIBELLE: 'Libellé' }) === undefined, 'Controle_Fiche_Local : fiche complète acceptée');
  verifier(controlerFicheLibelleMouvement({ CODE: ' ', LIBELLE: 'Libellé' }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : code vide refusé');
  verifier(controlerFicheLibelleMouvement({ CODE: 'LIB', LIBELLE: '' }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : libellé vide refusé');

  const tries = trierLibellesMouvements([{ IDPARTS_LIBELLE_MVT: 3 }, { IDPARTS_LIBELLE_MVT: 1 }]);
  verifier(tries[0].IDPARTS_LIBELLE_MVT === 1, 'tri par identifiant croissant');
  verifier(choisisDansLOrdre(tries, [3, 1]).join() === '1,3', 'choix dans l\'ordre de la table');
}
