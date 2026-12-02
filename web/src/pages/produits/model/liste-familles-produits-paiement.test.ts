/*
 * Vérification du modèle de la liste et de la fiche « Famille de produits de paiement »
 * (docs/origine/table_familles_produits_paiement.md). `verifierListeFamillesProduitsPaiement()` lève une erreur au
 * premier cas faux.
 */
import {
  AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT,
  CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT_PAIEMENT,
  QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT,
  aucuneFamilleProduitPaiementChoisie,
  basculerFamilleProduitPaiement,
  champsFamilleProduitPaiementManquants,
  demandeConfirmationFamillesProduitPaiement,
  famillesProduitPaiementChoisiesDansLOrdre,
  questionFamillesProduitPaiementNombreuses,
  rangFamilleProduitPaiement,
  trierFamillesProduitPaiement,
} from './liste-familles-produits-paiement';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierListeFamillesProduitsPaiement(): void {
  attendre(aucuneFamilleProduitPaiementChoisie(0) && !aucuneFamilleProduitPaiementChoisie(1), '[PRO-R28] aucune ligne choisie');
  attendre(AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT === 'Aucune ligne sélectionnée dans la liste en cours', '[PRO-R28] message');
  attendre(!demandeConfirmationFamillesProduitPaiement(999) && demandeConfirmationFamillesProduitPaiement(1000), '[PRO-R29] borne 1000 incluse');
  attendre(
    questionFamillesProduitPaiementNombreuses(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[PRO-R29] question',
  );
  attendre(aucuneFamilleProduitPaiementChoisie(0), '[PRO-R30] suppression sans ligne choisie');
  attendre(QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT === 'Confirmez vous la suppression des lignes sélectionnées ?', '[PRO-R31] question');
  attendre(
    champsFamilleProduitPaiementManquants('', 'B') && champsFamilleProduitPaiementManquants('A', '  ') && !champsFamilleProduitPaiementManquants('A', 'B'),
    'OK (F5) — champs obligatoires',
  );
  attendre(CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT_PAIEMENT === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message');
  attendre(
    basculerFamilleProduitPaiement([1, 2], 3, false).join() === '3' &&
      basculerFamilleProduitPaiement([1], 2, true).join() === '1,2' &&
      basculerFamilleProduitPaiement([1, 2], 2, true).join() === '1',
    'Sélection — clic et Ctrl+clic',
  );
  const lignes = trierFamillesProduitPaiement([
    { IDFAMILLES_PRODUITS_PAIEMENT: 3 },
    { IDFAMILLES_PRODUITS_PAIEMENT: 1 },
    { IDFAMILLES_PRODUITS_PAIEMENT: 2 },
  ]);
  attendre(famillesProduitPaiementChoisiesDansLOrdre(lignes, [3, 1]).join() === '1,3', 'Sélection — ordre de la table');
  attendre(
    rangFamilleProduitPaiement(-1, 3) === 0 && rangFamilleProduitPaiement(5, 3) === 2 && rangFamilleProduitPaiement(0, 0) === -1,
    'Parcours — bornes',
  );
}
