/*
 * Vérification du modèle de la liste et de la fiche des familles produits douanes
 * (docs/origine/table_familles_produits_douanes.md, docs/origine/fiche_familles_produits_douanes.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierFamillesDouane()` lève une erreur au premier cas faux et s'enveloppera dans un
 * cas de test quand le lanceur existera.
 */
import {
  aucuneFamilleDouaneChoisie,
  basculerFamilleDouane,
  champsFamilleDouaneManquants,
  demandeConfirmationFamillesDouane,
  famillesDouaneChoisiesDansLOrdre,
  rangFamilleDouane,
} from './liste-familles-produits-douanes';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFamillesDouane(): void {
  attendre(aucuneFamilleDouaneChoisie(0), '[NOM-R12] [NOM-R14] aucune ligne choisie → message');
  attendre(!aucuneFamilleDouaneChoisie(1), '[NOM-R12] [NOM-R14] une ligne choisie → pas de message');
  attendre(demandeConfirmationFamillesDouane(1000), '[NOM-R13] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationFamillesDouane(999), '[NOM-R13] 999 lignes choisies → pas de question');
  attendre(champsFamilleDouaneManquants('', 'Libellé'), 'Controle_Fiche_Local : code vide → refus');
  attendre(champsFamilleDouaneManquants('VIN', ' '), 'Controle_Fiche_Local : libellé vide → refus');
  attendre(!champsFamilleDouaneManquants('VIN', 'Vins'), 'Controle_Fiche_Local : champs saisis → accepté');
  attendre(basculerFamilleDouane([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerFamilleDouane([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(
    famillesDouaneChoisiesDansLOrdre([{ IDFAMILLES_PRODUITS_DOUANES: 2 }, { IDFAMILLES_PRODUITS_DOUANES: 1 }], [1, 2]).join(',') === '2,1',
    'ordre de la table',
  );
  attendre(rangFamilleDouane(5, 3) === 2 && rangFamilleDouane(-1, 3) === 0 && rangFamilleDouane(0, 0) === -1, 'rang borné');
}
