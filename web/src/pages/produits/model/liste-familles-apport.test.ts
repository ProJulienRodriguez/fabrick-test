/*
 * Vérification du modèle de la liste et de la fiche « Famille d'apport » (docs/origine/table_apport_famille.md).
 *
 * Même situation que fiche-produit.test.ts : fichier vérifié par les types ; `verifierListeFamillesApport()` lève une
 * erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE_FAMILLE,
  CHAMPS_OBLIGATOIRES_FAMILLE,
  QUESTION_SUPPRESSION_FAMILLE,
  aucuneFamilleChoisie,
  basculerFamille,
  champsFamilleManquants,
  demandeConfirmationFamilles,
  famillesChoisiesDansLOrdre,
  questionFamillesNombreuses,
  rangFamille,
  trierFamilles,
} from './liste-familles-apport';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierListeFamillesApport(): void {
  attendre(aucuneFamilleChoisie(0) && !aucuneFamilleChoisie(1), '[PRO-R18] aucune ligne choisie');
  attendre(AUCUNE_LIGNE_FAMILLE === 'Aucune ligne sélectionnée dans la liste en cours', '[PRO-R18] message');
  attendre(!demandeConfirmationFamilles(999) && demandeConfirmationFamilles(1000), '[PRO-R19] borne 1000 incluse');
  attendre(
    questionFamillesNombreuses(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[PRO-R19] question',
  );
  attendre(aucuneFamilleChoisie(0), '[PRO-R20] suppression sans ligne choisie');
  attendre(QUESTION_SUPPRESSION_FAMILLE === 'Confirmez vous la suppression des lignes sélectionnées ?', '[PRO-R21] question');
  attendre(champsFamilleManquants('', 'B') && champsFamilleManquants('A', '  ') && !champsFamilleManquants('A', 'B'), 'OK (F5) — champs obligatoires');
  attendre(CHAMPS_OBLIGATOIRES_FAMILLE === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message');
  attendre(basculerFamille([1, 2], 3, false).join() === '3' && basculerFamille([1], 2, true).join() === '1,2' && basculerFamille([1, 2], 2, true).join() === '1', 'Sélection — clic et Ctrl+clic');
  const lignes = trierFamilles([{ IDAPPORT_FAMILLE: 3 }, { IDAPPORT_FAMILLE: 1 }, { IDAPPORT_FAMILLE: 2 }]);
  attendre(famillesChoisiesDansLOrdre(lignes, [3, 1]).join() === '1,3', 'Sélection — ordre de la table');
  attendre(rangFamille(-1, 3) === 0 && rangFamille(5, 3) === 2 && rangFamille(0, 0) === -1, 'Parcours — bornes');
}
