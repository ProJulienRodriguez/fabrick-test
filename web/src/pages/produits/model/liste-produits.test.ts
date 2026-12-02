/*
 * Vérification du modèle de la liste des produits (docs/origine/table_produits.md).
 * Fichier vérifié par les types ; `verifierListeProduits()` lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE_PRODUIT,
  QUESTION_SUPPRESSION_PRODUIT,
  aucunProduitChoisi,
  basculerProduit,
  bornesPageProduits,
  demandeConfirmationProduits,
  filtrerParRecherche,
  filtrerSelonActif,
  lignesPageProduits,
  messageSuppressionProduitRefusee,
  nombrePagesProduits,
  produitsChoisisDansLOrdre,
  produitsSelectionnables,
  questionProduitsNombreux,
  trierProduits,
} from './liste-produits';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierListeProduits(): void {
  attendre(aucunProduitChoisi(0) && !aucunProduitChoisi(1), '[PRO-R12] aucune ligne choisie');
  attendre(AUCUNE_LIGNE_PRODUIT === 'Aucune ligne sélectionnée dans la liste en cours', '[PRO-R12] message');
  attendre(!demandeConfirmationProduits(999) && demandeConfirmationProduits(1000), '[PRO-R13] borne 1000 incluse');
  attendre(
    questionProduitsNombreux(1000) === 'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    '[PRO-R13] question',
  );
  const choix = produitsSelectionnables([
    { IDPRODUITS: 1, CODE_PRODUIT: 'A', LIBELLE: 'Actif', ESTINACTIF: false },
    { IDPRODUITS: 2, CODE_PRODUIT: 'B', LIBELLE: 'Ancien', ESTINACTIF: true },
  ]);
  attendre(choix.gardees.length === 1 && choix.gardees[0].IDPRODUITS === 1, '[PRO-R14] produit inactif retiré de la sélection');
  attendre(
    choix.messages[0] === 'Liste des produits — Le produit B-Ancien est inactif. Il n\'est pas possible de le sélectionner. Suppression du produit de la sélection.',
    '[PRO-R14] message',
  );
  attendre(aucunProduitChoisi(0), '[PRO-R15] suppression sans ligne choisie');
  attendre(QUESTION_SUPPRESSION_PRODUIT === 'Confirmez vous la suppression des lignes sélectionnées ?', '[PRO-R16] question');
  attendre(messageSuppressionProduitRefusee('x') === 'La suppression a été refusé. Détail technique du refus : x', 'Supprimer — refus de la base');
  const lignes = [{ IDPRODUITS: 1, ESTINACTIF: false }, { IDPRODUITS: 2, ESTINACTIF: true }, { IDPRODUITS: 3 }];
  attendre(filtrerSelonActif(lignes, '1').length === 2 && filtrerSelonActif(lignes, '2').length === 1 && filtrerSelonActif(lignes, '3').length === 3, 'Sel_Actif — actifs, inactifs, tous');
  attendre(filtrerParRecherche([{ CODE_PRODUIT: 'EDV', LIBELLE: 'Eau-de-vie' }, { CODE_PRODUIT: 'LIE', LIBELLE: 'Lies' }], 'eau').length === 1, 'Recherche — code ou libellé');
  attendre(nombrePagesProduits(0) === 1 && nombrePagesProduits(50) === 1 && nombrePagesProduits(51) === 2, 'Pagination — 50 lignes par page');
  attendre(bornesPageProduits(1, 120).debut === 51 && bornesPageProduits(1, 120).fin === 100 && bornesPageProduits(0, 0).fin === 0, 'Pagination — bornes');
  attendre(lignesPageProduits(Array.from({ length: 120 }, (_, rang) => rang), 2).length === 20, 'Pagination — dernière page');
  attendre(
    basculerProduit([1, 2], 3, false).join() === '3' && basculerProduit([1], 2, true).join() === '1,2' && basculerProduit([1, 2], 2, true).join() === '1',
    'Sélection — clic et Ctrl+clic',
  );
  attendre(produitsChoisisDansLOrdre(trierProduits([{ IDPRODUITS: 3 }, { IDPRODUITS: 1 }]), [3, 1]).join() === '1,3', 'Sélection — ordre de la table');
}
