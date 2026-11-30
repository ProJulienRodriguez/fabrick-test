/*
 * Vérification du modèle de la liste des sous entrepositaires (docs/origine/table_sous_entrepositaires.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que les autres modèles de pages) : ce fichier
 * est vérifié par les types ; `verifierSousEntrepositaires()` lève une erreur au premier cas faux.
 */
import {
  aucunSousEntrepositaireChoisi,
  basculerSousEntrepositaire,
  champsSousEntrepositaireManquants,
  demandeConfirmationSousEntrepositaires,
  lignesAffichees,
  rangSousEntrepositaire,
  sousEntrepositairesChoisisDansLOrdre,
  trierSousEntrepositaires,
} from './liste-sous-entrepositaires';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierSousEntrepositaires(): void {
  attendre(aucunSousEntrepositaireChoisi(0), '[NOM-R2] [NOM-R4] aucune ligne choisie → message');
  attendre(!aucunSousEntrepositaireChoisi(1), '[NOM-R2] [NOM-R4] une ligne choisie → pas de message');
  attendre(demandeConfirmationSousEntrepositaires(1000), '[NOM-R3] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationSousEntrepositaires(999), '[NOM-R3] 999 lignes choisies → pas de question');
  attendre(basculerSousEntrepositaire([1, 2], 3, false).join(',') === '3', 'clic : seule la ligne cliquée');
  attendre(basculerSousEntrepositaire([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : la ligne est retirée');
  attendre(
    sousEntrepositairesChoisisDansLOrdre([{ IDSOUS_ENTREPOSITAIRES: 2 }, { IDSOUS_ENTREPOSITAIRES: 1 }], [1, 2]).join(',') === '2,1',
    'ordre de la table',
  );
  attendre(trierSousEntrepositaires([{ IDSOUS_ENTREPOSITAIRES: 5 }, { IDSOUS_ENTREPOSITAIRES: 3 }])[0]?.IDSOUS_ENTREPOSITAIRES === 3, 'tri par identifiant');
  const jointes = lignesAffichees(
    [{ IDSOUS_ENTREPOSITAIRES: 1, IDSITES_DISTILLERIES: 7 }, { IDSOUS_ENTREPOSITAIRES: 2, IDSITES_DISTILLERIES: 9 }],
    [{ IDSITES_DISTILLERIES: 7, CODE_SITE: 'S7', LIBELLE: 'Site sept' }],
  );
  attendre(jointes[0]?.CODE_SITE === 'S7' && jointes[0]?.LIBELLE_SITE === 'Site sept', 'jointure : site connu');
  attendre(jointes[1]?.CODE_SITE === undefined, 'jointure : site inconnu → cellules vides');
  const complete = { IDSITES_DISTILLERIES: '7', CODE_SOUS_ENTREPOSITAIRE: 'C1', LIBELLE: 'Libellé', NUM_ACCISE: 'A1' };
  attendre(!champsSousEntrepositaireManquants(complete), 'Controle_Fiche_Local : saisie complète → pas de message');
  attendre(champsSousEntrepositaireManquants({ ...complete, IDSITES_DISTILLERIES: '' }), 'Controle_Fiche_Local l. 16 : site vide → message');
  attendre(champsSousEntrepositaireManquants({ ...complete, CODE_SOUS_ENTREPOSITAIRE: ' ' }), 'Controle_Fiche_Local l. 17 : code vide → message');
  attendre(champsSousEntrepositaireManquants({ ...complete, LIBELLE: '' }), 'Controle_Fiche_Local l. 18 : libellé vide → message');
  attendre(champsSousEntrepositaireManquants({ ...complete, NUM_ACCISE: '' }), "Controle_Fiche_Local l. 19 : numéro d'accise vide → message");
  attendre(rangSousEntrepositaire(5, 3) === 2 && rangSousEntrepositaire(-1, 3) === 0 && rangSousEntrepositaire(0, 0) === -1, 'parcours borné');
}
