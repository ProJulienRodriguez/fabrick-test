/*
 * Vérification du modèle de la liste et de la fiche des types d'apporteurs (docs/origine/table_type_apporteur.md,
 * docs/origine/fiche_type_apporteur.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce fichier
 * est vérifié par les types ; `verifierTypesApporteur()` lève une erreur au premier cas faux et s'enveloppera dans
 * un cas de test quand le lanceur existera.
 */
import {
  aucunTypeApporteurChoisi,
  basculerTypeApporteur,
  champsTypeApporteurManquants,
  demandeConfirmationTypesApporteur,
  rangTypeApporteur,
  typesApporteurChoisisDansLOrdre,
} from './liste-types-apporteurs';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierTypesApporteur(): void {
  attendre(aucunTypeApporteurChoisi(0), '[APP2-R33] [APP2-R35] aucune ligne choisie → message');
  attendre(!aucunTypeApporteurChoisi(1), '[APP2-R33] [APP2-R35] une ligne choisie → pas de message');
  attendre(demandeConfirmationTypesApporteur(1000), '[APP2-R34] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationTypesApporteur(999), '[APP2-R34] 999 lignes choisies → pas de question');
  attendre(champsTypeApporteurManquants('A', 'Libellé', ''), 'Controle_Fiche_Local : type de traitement vide → refus');
  attendre(champsTypeApporteurManquants(' ', 'Libellé', '1'), 'Controle_Fiche_Local : code vide → refus');
  attendre(!champsTypeApporteurManquants('A', 'Libellé', '0'), 'Controle_Fiche_Local : champs saisis → accepté');
  attendre(basculerTypeApporteur([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerTypeApporteur([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(typesApporteurChoisisDansLOrdre([{ IDTYPE_APPORTEUR: 2 }, { IDTYPE_APPORTEUR: 1 }], [1, 2]).join(',') === '2,1', 'ordre de la table');
  attendre(rangTypeApporteur(5, 3) === 2 && rangTypeApporteur(-1, 3) === 0 && rangTypeApporteur(0, 0) === -1, 'rang borné');
}
