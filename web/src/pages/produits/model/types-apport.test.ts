/*
 * Vérification du modèle de la liste et de la fiche « Type d'apport » (docs/origine/table_apport_type.md,
 * docs/origine/fiche_apport_type.md).
 *
 * Même situation que liste-familles-apport.test.ts : fichier vérifié par les types ; `verifierTypesApport()` lève une
 * erreur au premier cas faux. Un cas par règle, l'identifiant de la règle dans son titre.
 */
import {
  AUCUNE_LIGNE_TYPE_APPORT,
  QUESTION_PRODUIT_NON_VIN_SERVEUR,
  aucunTypeChoisi,
  basculerTypeApport,
  bornesPageTypes,
  demandeConfirmationTypes,
  demandeProduitNonVin,
  estProduitVin,
  estQuestionProduitNonVin,
  ficheTypeApportIncorrecte,
  lignesDeLaPage,
  messageSuppressionRefusee,
  questionTypesNombreux,
  rangBorne,
  rangMemeCle,
  typesChoisisDansLOrdre,
  type SaisiesControlees,
} from './types-apport';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const FICHE_COMPLETE: SaisiesControlees = { CODE: 'C', LIBELLE: 'L', IDAPPORT_FAMILLE: '1', CodeFrAgriMer: 'X', MODEECH: '1', DTECH: '2026-03-31', BPDAPP: '' };

export function verifierTypesApport(): void {
  attendre(aucunTypeChoisi(0) && !aucunTypeChoisi(1), '[PRO-R7] aucune ligne choisie → « Aucune ligne sélectionnée dans la liste en cours »');
  attendre(AUCUNE_LIGNE_TYPE_APPORT === 'Aucune ligne sélectionnée dans la liste en cours', '[PRO-R7] message d\'origine mot pour mot');
  attendre(aucunTypeChoisi(0), '[PRO-R9] suppression sans ligne choisie → même message');
  attendre(!demandeConfirmationTypes(999) && demandeConfirmationTypes(1000), '[PRO-R8] question à partir de 1 000 lignes, borne incluse');
  attendre(
    questionTypesNombreux(1000) === 'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    '[PRO-R8] texte de la question',
  );
  attendre(
    messageSuppressionRefusee('refus') === 'La suppression a été refusé. Détail technique du refus : refus',
    '[PRO-R10] refus de la base : message d\'origine et détail',
  );

  attendre(demandeProduitNonVin({ IDTYPEVIN: 2, IDPRODUITS: 7, IDZONE_VITICOLE: 0 }, [{ IDPRODUITS: 7, TypeMLV: 'M' }]), '[PRO-R37] type de vin et produit non vin → question');
  attendre(!demandeProduitNonVin({ IDTYPEVIN: 2, IDPRODUITS: 7, IDZONE_VITICOLE: 0 }, [{ IDPRODUITS: 7, TypeMLV: ' v ' }]), '[PRO-R37] TypeMLV « v » sans casse ni espaces : produit vin');
  attendre(!demandeProduitNonVin({ IDTYPEVIN: 0, IDPRODUITS: 7, IDZONE_VITICOLE: 0 }, [{ IDPRODUITS: 7, TypeMLV: 'M' }]), '[PRO-R37] sans type de vin : pas de question');
  attendre(!demandeProduitNonVin({ IDTYPEVIN: 2, IDPRODUITS: 8, IDZONE_VITICOLE: 0 }, [{ IDPRODUITS: 7, TypeMLV: 'M' }]), '[PRO-R37] produit introuvable : la règle ne s\'applique pas');
  attendre(estProduitVin('V') && !estProduitVin(''), '[PRO-R37] comparaison TypeMLV ~= « V »');
  attendre(estQuestionProduitNonVin(QUESTION_PRODUIT_NON_VIN_SERVEUR) && !estQuestionProduitNonVin('Cette ligne existe déjà'), '[PRO-R37] question du serveur reconnue');

  const lignes = [
    { IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: null },
    { IDTYPEVIN: null, IDPRODUITS: 2, IDZONE_VITICOLE: 3 },
  ];
  attendre(rangMemeCle(lignes, { IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: 0 }) === 0, 'Doublon : « aucun » compte comme une valeur');
  attendre(rangMemeCle(lignes, { IDTYPEVIN: 0, IDPRODUITS: 2, IDZONE_VITICOLE: 0 }) === -1, 'Doublon : clé absente de la grille');

  attendre(!ficheTypeApportIncorrecte(FICHE_COMPLETE), 'Contrôle de la fiche : fiche complète en mode 1');
  attendre(ficheTypeApportIncorrecte({ ...FICHE_COMPLETE, CodeFrAgriMer: ' ' }), 'Contrôle de la fiche : code France AgriMer obligatoire');
  attendre(ficheTypeApportIncorrecte({ ...FICHE_COMPLETE, DTECH: '' }), 'Contrôle de la fiche : mode 1 sans date d\'échéance');
  attendre(!ficheTypeApportIncorrecte({ ...FICHE_COMPLETE, MODEECH: '2', DTECH: '', BPDAPP: '2' }), 'Contrôle de la fiche : mode 2 avec base 2');
  attendre(ficheTypeApportIncorrecte({ ...FICHE_COMPLETE, MODEECH: '2', BPDAPP: '0' }), 'Contrôle de la fiche : mode 2 sans base');
  attendre(ficheTypeApportIncorrecte({ ...FICHE_COMPLETE, MODEECH: '0' }), 'Contrôle de la fiche : mode absent');

  attendre(basculerTypeApport([1, 2], 3, false).join() === '3', 'Clic : la ligne seule');
  attendre(basculerTypeApport([1, 2], 2, true).join() === '1', 'Ctrl+clic : retire une ligne choisie');
  attendre(typesChoisisDansLOrdre([{ IDAPPORT_TYPE: 5 }, { IDAPPORT_TYPE: 2 }], [2, 5]).join() === '5,2', 'Choix dans l\'ordre de la table');
  attendre(rangBorne(9, 3) === 2 && rangBorne(-1, 3) === 0 && rangBorne(0, 0) === -1, 'Parcours borné');
  const cent = Array.from({ length: 120 }, (_, rang) => rang);
  attendre(lignesDeLaPage(cent, 2).length === 20 && lignesDeLaPage(cent, 0).length === 50, 'Pages de 50 lignes au plus');
  const bornes = bornesPageTypes(2, 120);
  attendre(bornes.debut === 101 && bornes.fin === 120, 'Bornes de la dernière page');
}
