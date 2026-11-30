/*
 * Vérification du modèle de la liste et de la fiche des types de droits
 * (docs/origine/table_types_droits.md, docs/origine/fiche_types_droits.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierTypesDroits()` lève une erreur au premier cas faux.
 */
import {
  aucunTypeDroitChoisi,
  basculerTypeDroit,
  champsTypeDroitManquants,
  demandeConfirmationTypesDroits,
  rangTypeDroit,
  typesDroitsChoisisDansLOrdre,
} from './liste-types-droits';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierTypesDroits(): void {
  attendre(aucunTypeDroitChoisi(0), '[NOM-R22] [NOM-R24] aucune ligne choisie → message');
  attendre(!aucunTypeDroitChoisi(1), '[NOM-R22] [NOM-R24] une ligne choisie → pas de message');
  attendre(demandeConfirmationTypesDroits(1000), '[NOM-R23] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationTypesDroits(999), '[NOM-R23] 999 lignes choisies → pas de question');
  attendre(champsTypeDroitManquants('', 'Libellé'), 'Controle_Fiche_Local : code vide → refus');
  attendre(champsTypeDroitManquants('VIN', ' '), 'Controle_Fiche_Local : libellé vide → refus');
  attendre(!champsTypeDroitManquants('VIN', 'Vins'), 'Controle_Fiche_Local : champs saisis → accepté');
  attendre(basculerTypeDroit([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerTypeDroit([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(typesDroitsChoisisDansLOrdre([{ IDTYPES_DROITS: 2 }, { IDTYPES_DROITS: 1 }], [1, 2]).join(',') === '2,1', 'ordre de la table');
  attendre(rangTypeDroit(5, 3) === 2 && rangTypeDroit(-1, 3) === 0 && rangTypeDroit(0, 0) === -1, 'rang borné');
}
