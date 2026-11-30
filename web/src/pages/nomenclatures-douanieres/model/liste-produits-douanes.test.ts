/*
 * Vérification du modèle de la liste et de la fiche des produits douanes
 * (docs/origine/table_produits_douanes.md, docs/origine/fiche_produits_douanes.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierProduitsDouane()` lève une erreur au premier cas faux.
 */
import {
  ALCOOL_AVEC_TYPE_DROIT,
  MATIERE_PREMIERE_SANS_TYPE_DROIT,
  aucunProduitDouaneChoisi,
  basculerProduitDouane,
  champsProduitDouaneManquants,
  controleCategorieTypeDroit,
  degreVisible,
  demandeConfirmationProduitsDouane,
  produitsDouaneChoisisDansLOrdre,
  questionProduitsDouaneNombreux,
  rangProduitDouane,
} from './liste-produits-douanes';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierProduitsDouane(): void {
  attendre(aucunProduitDouaneChoisi(0), '[NOM-R27] [NOM-R29] aucune ligne choisie → message');
  attendre(!aucunProduitDouaneChoisi(1), '[NOM-R27] [NOM-R29] une ligne choisie → pas de message');
  attendre(demandeConfirmationProduitsDouane(1000), '[NOM-R28] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationProduitsDouane(999), '[NOM-R28] 999 lignes choisies → pas de question');
  attendre(
    questionProduitsDouaneNombreux(1000) ===
      'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    '[NOM-R28] texte exact de la question, avec le nombre de fiches',
  );
  attendre(champsProduitDouaneManquants('', 'Vin', '3'), 'Controle_Fiche_Local : code vide → refus');
  attendre(champsProduitDouaneManquants('ESS', ' ', '3'), 'Controle_Fiche_Local : libellé vide → refus');
  attendre(champsProduitDouaneManquants('ESS', 'Vin', ''), 'Controle_Fiche_Local : catégorie vide → refus');
  attendre(!champsProduitDouaneManquants('ESS', 'Vin', '3'), 'Controle_Fiche_Local : champs saisis → accepté');
  attendre(controleCategorieTypeDroit(1, 1) === MATIERE_PREMIERE_SANS_TYPE_DROIT, 'Controle_Fiche_Local l. 23 : catégorie 1 avec type de droit → refus');
  attendre(controleCategorieTypeDroit(1, 0) === null, 'Controle_Fiche_Local l. 23 : catégorie 1 sans type de droit → accepté');
  attendre(controleCategorieTypeDroit(3, 0) === ALCOOL_AVEC_TYPE_DROIT, 'Controle_Fiche_Local l. 29 : catégorie 3 sans type de droit → refus');
  attendre(controleCategorieTypeDroit(3, 1) === null, 'Controle_Fiche_Local l. 29 : catégorie 3 avec type de droit → accepté');
  attendre(degreVisible(3) && !degreVisible(1), 'MAJ_CHAMPS : degré visible pour la catégorie 3 seulement');
  attendre(basculerProduitDouane([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerProduitDouane([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(
    produitsDouaneChoisisDansLOrdre([{ IDPRODUITS_DOUANES: 2 }, { IDPRODUITS_DOUANES: 1 }], [1, 2]).join(',') === '2,1',
    'ordre de la table',
  );
  attendre(rangProduitDouane(5, 3) === 2 && rangProduitDouane(-1, 3) === 0 && rangProduitDouane(0, 0) === -1, 'rang borné');
}
