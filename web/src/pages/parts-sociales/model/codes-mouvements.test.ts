/*
 * Vérification du modèle de la liste et de la fiche des codes mouvements
 * (docs/origine/table_parts_codemvt.md, docs/origine/fiche_parts_codemvt.md).
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que mouvements.test.ts) : ce fichier est
 * vérifié par les types ; `verifierCodesMouvements()` lève une erreur au premier cas faux.
 */
import {
  AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  basculerChoix,
  choisisDansLOrdre,
  controlerFicheCodeMouvement,
  deciderOuverture,
  estMouvemente,
  trierCodesMouvements,
} from './codes-mouvements';

function verifier(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Cas faux : ${titre}`);
}

export function verifierCodesMouvements(): void {
  // [PS-R19] Modifier / Consulter sans ligne choisie.
  const sansLigne = deciderOuverture(0);
  verifier(sansLigne.nature === 'erreur' && sansLigne.message === AUCUNE_LIGNE, '[PS-R19] aucune ligne sélectionnée : message d\'origine');
  verifier(deciderOuverture(1).nature === 'ouvrir', '[PS-R19] une ligne : ouverture');
  // [PS-R20] borne incluse à 1000.
  verifier(deciderOuverture(999).nature === 'ouvrir', '[PS-R20] 999 lignes : ouverture directe');
  const longue = deciderOuverture(1000);
  verifier(longue.nature === 'question' && longue.question.startsWith('Vous avez demandé à passer en modification sur 1000 fiche(s).'), '[PS-R20] 1000 lignes : question d\'origine');

  // Controle_Fiche_Local.
  verifier(controlerFicheCodeMouvement({ CODE: 'SOUS', LIBELLE: 'Souscription', SENS: 'D', CONTREPARTIE: false }) === undefined, 'Controle_Fiche_Local : fiche complète acceptée');
  verifier(controlerFicheCodeMouvement({ CODE: ' ', LIBELLE: 'Souscription', SENS: 'D', CONTREPARTIE: false }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : code vide refusé');
  verifier(controlerFicheCodeMouvement({ CODE: 'SOUS', LIBELLE: '', SENS: 'C', CONTREPARTIE: false }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : libellé vide refusé');
  verifier(controlerFicheCodeMouvement({ CODE: 'SOUS', LIBELLE: 'Souscription', SENS: '', CONTREPARTIE: false }) === MESSAGE_CHAMPS_OBLIGATOIRES, 'Controle_Fiche_Local : sens hors D/C refusé');

  // RADAffiche_Local « Mouvementé ».
  const mouvements = [{ IDPARTS_CODEMVT: 100 }];
  verifier(estMouvemente(100, 'Modif', mouvements), 'Mouvementé : code utilisé, en modification');
  verifier(estMouvemente(100, 'MODIF', mouvements), 'Mouvementé : comparaison sans tenir compte de la casse (~=)');
  verifier(!estMouvemente(100, 'Visu', mouvements), 'Mouvementé : sans objet en consultation');
  verifier(!estMouvemente(101, 'Modif', mouvements), 'Mouvementé : code non utilisé, modification possible');
  verifier(!estMouvemente(undefined, 'Modif', mouvements), 'Mouvementé : sans objet en création');

  // Sélection et ordre.
  verifier(basculerChoix([1], 2, false).join() === '2', 'clic : ligne seule choisie');
  verifier(basculerChoix([1, 2], 2, true).join() === '1', 'Ctrl+clic : ligne retirée');
  const tries = trierCodesMouvements([{ IDPARTS_CODEMVT: 3 }, { IDPARTS_CODEMVT: 1 }]);
  verifier(tries[0].IDPARTS_CODEMVT === 1, 'tri par identifiant croissant');
  verifier(choisisDansLOrdre(tries, [3, 1]).join() === '1,3', 'choix dans l\'ordre de la table');
}
