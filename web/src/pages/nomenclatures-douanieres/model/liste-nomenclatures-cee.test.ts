/*
 * Vérification du modèle de la liste et de la fiche des nomenclatures CEE
 * (docs/origine/table_nomenclature_cee.md, docs/origine/fiche_nomenclature_cee.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierNomenclaturesCee()` lève une erreur au premier cas faux.
 */
import {
  aucuneNomenclatureChoisie,
  basculerNomenclatureCee,
  codeNomenclatureManquant,
  demandeConfirmationNomenclatures,
  nomenclaturesChoisiesDansLOrdre,
  rangNomenclatureCee,
} from './liste-nomenclatures-cee';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierNomenclaturesCee(): void {
  attendre(aucuneNomenclatureChoisie(0), '[NOM-R17] [NOM-R19] aucune ligne choisie → message');
  attendre(!aucuneNomenclatureChoisie(1), '[NOM-R17] [NOM-R19] une ligne choisie → pas de message');
  attendre(demandeConfirmationNomenclatures(1000), '[NOM-R18] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationNomenclatures(999), '[NOM-R18] 999 lignes choisies → pas de question');
  attendre(codeNomenclatureManquant(''), 'Controle_Fiche_Local : code vide → refus');
  attendre(codeNomenclatureManquant('   '), 'Controle_Fiche_Local : code fait d\'espaces → refus');
  attendre(!codeNomenclatureManquant('22041011'), 'Controle_Fiche_Local : code saisi → accepté');
  attendre(basculerNomenclatureCee([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerNomenclatureCee([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(
    nomenclaturesChoisiesDansLOrdre([{ IDNOMENCLATURE_CEE: 2 }, { IDNOMENCLATURE_CEE: 1 }], [1, 2]).join(',') === '2,1',
    'ordre de la table',
  );
  attendre(rangNomenclatureCee(5, 3) === 2 && rangNomenclatureCee(-1, 3) === 0 && rangNomenclatureCee(0, 0) === -1, 'rang borné');
}
