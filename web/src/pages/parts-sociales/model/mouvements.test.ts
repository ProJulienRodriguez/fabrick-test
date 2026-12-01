/*
 * Vérification du modèle de la liste et de la fiche des mouvements de parts sociales
 * (docs/origine/table_parts_historique_mvt.md, docs/origine/fiche_parts_historique_mvt.md).
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que pages/facturation-et-reglements/model/fiche.test.ts) :
 * ce fichier est vérifié par les types ; `verifierMouvements()` lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE,
  champsSaisissables,
  deciderOuverture,
  deciderSuppression,
  QUESTION_SUPPRESSION,
  devalidationVisible,
  estContrepartie,
  libelleAutomatique,
  motifConsultationSeule,
  rangFiche,
} from './mouvements';

function verifier(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Cas faux : ${titre}`);
}

export function verifierMouvements(): void {
  // [PS-R4] Modifier / Consulter sans ligne choisie.
  const sansLigne = deciderOuverture(0);
  verifier(sansLigne.nature === 'erreur' && sansLigne.message === AUCUNE_LIGNE, '[PS-R4] aucune ligne sélectionnée : message d\'origine');
  // [PS-R5] borne incluse à 1000.
  verifier(deciderOuverture(999).nature === 'ouvrir', '[PS-R5] 999 lignes : ouverture directe');
  const longue = deciderOuverture(1000);
  verifier(longue.nature === 'question' && longue.question.startsWith('Vous avez demandé à passer en modification sur 1000 fiche(s).'), '[PS-R5] 1000 lignes : question d\'origine');

  // [PS-R6] Supprimer sans ligne choisie.
  const suppressionVide = deciderSuppression(0);
  verifier(suppressionVide.nature === 'erreur' && suppressionVide.message === AUCUNE_LIGNE, '[PS-R6] aucune ligne choisie → Aucune ligne sélectionnée');
  // [PS-R7] question de confirmation avant toute écriture.
  const suppression = deciderSuppression(2);
  verifier(suppression.nature === 'question' && suppression.question === QUESTION_SUPPRESSION, '[PS-R7] lignes choisies → question de confirmation avant toute écriture');

  // Maj_champ.
  const credit = champsSaisissables({ SENS: 'C', CONTREPARTIE: false });
  verifier(credit.credit && !credit.debit && !credit.contrepartie, 'Maj_champ : sens C, crédit seul saisissable');
  const debit = champsSaisissables({ SENS: 'D', CONTREPARTIE: true });
  verifier(debit.debit && !debit.credit && debit.contrepartie, 'Maj_champ : autre sens, débit et contrepartie saisissables');
  const aucun = champsSaisissables(undefined);
  verifier(!aucun.debit && !aucun.credit && !aucun.contrepartie, 'Maj_champ : sans code, rien de saisissable');

  // RADAffiche.
  verifier(estContrepartie('0122') && !estContrepartie('0121'), 'contrepartie : numéro d\'ordre finissant par 2');
  verifier(motifConsultationSeule({ NUM_ORDRE: '0012', MOUVEMENT_VALIDE: true }) === 'Mouvement de contrepartie (modification impossible)', 'RADAffiche : contrepartie avant validé');
  verifier(motifConsultationSeule({ NUM_ORDRE: '0011', MOUVEMENT_VALIDE: true }) === 'Mouvement validé (modification impossible)', 'RADAffiche : mouvement validé');
  verifier(motifConsultationSeule({ NUM_ORDRE: '0011', MOUVEMENT_VALIDE: false }) === undefined, 'RADAffiche : mouvement modifiable');
  verifier(devalidationVisible({ IDPARTS_HISTORIQUE: 1, NUM_ORDRE: '0011', MOUVEMENT_VALIDE: true }, 'Modif'), 'Dévalider visible : validé, principal, en modification');
  verifier(!devalidationVisible({ IDPARTS_HISTORIQUE: 1, NUM_ORDRE: '0011', MOUVEMENT_VALIDE: true }, 'Visu'), 'Dévalider caché : ouvert en consultation');
  verifier(!devalidationVisible({ IDPARTS_HISTORIQUE: 1, NUM_ORDRE: '0012', MOUVEMENT_VALIDE: true }, 'Modif'), 'Dévalider caché : contrepartie');

  // Generation_Libelle_Auto.
  verifier(
    libelleAutomatique({ contrepartieSaisissable: true, idApporteur: 1, idContrepartie: 2, libelleMouvement: 'Cession', codeApporteur: 'A1', codeContrepartie: 'A2' }) === 'Cession de A1 à A2',
    'libellé automatique avec contrepartie',
  );
  verifier(
    libelleAutomatique({ contrepartieSaisissable: false, idApporteur: 1, idContrepartie: 2, libelleMouvement: 'Cession', codeApporteur: 'A1', codeContrepartie: 'A2' }) === undefined,
    'libellé inchangé sans contrepartie saisissable',
  );

  verifier(rangFiche(5, 3) === 2 && rangFiche(-1, 3) === 0 && rangFiche(0, 0) === -1, 'parcours des fiches borné');
}
