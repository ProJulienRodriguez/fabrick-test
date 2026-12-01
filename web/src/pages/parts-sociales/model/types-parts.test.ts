/*
 * Vérification du modèle de la liste et de la fiche des types de parts sociales
 * (docs/origine/table_parts_types.md, docs/origine/fiche_parts_types.md).
 * Même situation que codes-mouvements.test.ts : `verifierTypesParts()` lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  choisisTypesDansLOrdre,
  controlerFicheTypePart,
  deciderOuverture,
  libelleNombreTypes,
  prixSaisi,
  trierTypesParts,
} from './types-parts';

function verifier(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Cas faux : ${titre}`);
}

export function verifierTypesParts(): void {
  // [PS-R9] / [PS-R10] ouverture.
  const sansLigne = deciderOuverture(0);
  verifier(sansLigne.nature === 'erreur' && sansLigne.message === AUCUNE_LIGNE, '[PS-R9] aucune ligne sélectionnée : message d\'origine');
  verifier(deciderOuverture(999).nature === 'ouvrir', '[PS-R10] 999 lignes : ouverture directe');
  verifier(deciderOuverture(1000).nature === 'question', '[PS-R10] 1000 lignes : question (borne incluse)');

  // Controle_Fiche_Local : code et libellé obligatoires, prix facultatif.
  verifier(controlerFicheTypePart({ CODE: 'PS', LIBELLE: 'Part' }) === undefined, 'Controle_Fiche_Local : fiche complète acceptée sans prix');
  verifier(controlerFicheTypePart({ CODE: ' ', LIBELLE: 'Part' }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : code vide refusé');
  verifier(controlerFicheTypePart({ CODE: 'PS', LIBELLE: '' }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : libellé vide refusé');
  verifier(prixSaisi('') === 0, 'prix vide : 0');
  verifier(prixSaisi('15,5') === 15.5, 'prix à virgule');
  verifier(prixSaisi('abc') === undefined, 'prix non numérique');

  // Tri, sélection, Somme.
  const tries = trierTypesParts([{ IDPARTS_TYPE: 3 }, { IDPARTS_TYPE: 1 }]);
  verifier(tries[0].IDPARTS_TYPE === 1, 'tri par identifiant croissant');
  verifier(choisisTypesDansLOrdre(tries, [3, 1]).join() === '1,3', 'choix dans l\'ordre de la table');
  verifier(libelleNombreTypes(1, '1') === '1 type de parts' && libelleNombreTypes(2, '2') === '2 types de parts', 'Somme : pluriel');
}
