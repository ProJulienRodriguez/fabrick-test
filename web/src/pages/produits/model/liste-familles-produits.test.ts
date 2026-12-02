/*
 * Vérification du modèle de la liste et de la fiche « Famille de produit » (docs/origine/table_familles_produits.md).
 * Fichier vérifié par les types ; `verifierListeFamillesProduits()` lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE_FAMILLE_PRODUIT,
  CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT,
  QUESTION_SUPPRESSION_FAMILLE_PRODUIT,
  aucuneFamilleProduitChoisie,
  basculerFamilleProduit,
  champsFamilleProduitManquants,
  demandeConfirmationFamillesProduit,
  famillesProduitChoisiesDansLOrdre,
  questionFamillesProduitNombreuses,
  rangFamilleProduit,
  trierFamillesProduit,
} from './liste-familles-produits';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierListeFamillesProduits(): void {
  attendre(aucuneFamilleProduitChoisie(0) && !aucuneFamilleProduitChoisie(1), '[PRO-R33] aucune ligne choisie');
  attendre(AUCUNE_LIGNE_FAMILLE_PRODUIT === 'Aucune ligne sélectionnée dans la liste en cours', '[PRO-R33] message');
  attendre(!demandeConfirmationFamillesProduit(999) && demandeConfirmationFamillesProduit(1000), '[PRO-R34] borne 1000 incluse');
  attendre(
    questionFamillesProduitNombreuses(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[PRO-R34] question',
  );
  attendre(aucuneFamilleProduitChoisie(0), '[PRO-R35] suppression sans ligne choisie');
  attendre(QUESTION_SUPPRESSION_FAMILLE_PRODUIT === 'Confirmez vous la suppression des lignes sélectionnées ?', '[PRO-R36] question');
  attendre(champsFamilleProduitManquants('', 'B') && champsFamilleProduitManquants('A', '  ') && !champsFamilleProduitManquants('A', 'B'), 'OK (F5) — champs obligatoires');
  attendre(CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message');
  attendre(
    basculerFamilleProduit([1, 2], 3, false).join() === '3' && basculerFamilleProduit([1], 2, true).join() === '1,2' && basculerFamilleProduit([1, 2], 2, true).join() === '1',
    'Sélection — clic et Ctrl+clic',
  );
  const lignes = trierFamillesProduit([{ IDFAMILLES_PRODUITS: 3 }, { IDFAMILLES_PRODUITS: 1 }, { IDFAMILLES_PRODUITS: 2 }]);
  attendre(famillesProduitChoisiesDansLOrdre(lignes, [3, 1]).join() === '1,3', 'Sélection — ordre de la table');
  attendre(rangFamilleProduit(-1, 3) === 0 && rangFamilleProduit(5, 3) === 2 && rangFamilleProduit(0, 0) === -1, 'Parcours — bornes');
}
