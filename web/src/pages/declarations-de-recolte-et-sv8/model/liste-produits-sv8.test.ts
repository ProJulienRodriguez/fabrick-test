/*
 * Vérification du modèle de la liste et de la fiche des produits SV8 (docs/origine/table_sv8_produit.md,
 * docs/origine/fiche_sv8_produit.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que liste-zones-viticoles.test.ts) : ce fichier
 * est vérifié par les types ; `verifierProduitsSv8()` lève une erreur au premier cas faux et s'enveloppera dans un cas
 * de test quand le lanceur existera.
 */
import {
  QUESTION_ENLEVER_ZONE,
  aucunProduitChoisi,
  basculerProduit,
  champsProduitManquants,
  demandeConfirmationProduits,
  produitsChoisisDansLOrdre,
  questionProduitsNombreux,
  rangProduit,
  trierProduits,
  zonesAEcrire,
  zonesDuProduit,
} from './liste-produits-sv8';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierProduitsSv8(): void {
  attendre(aucunProduitChoisi(0), '[DEC-R51] [DEC-R53] aucune ligne choisie → message');
  attendre(!aucunProduitChoisi(1), '[DEC-R51] [DEC-R53] une ligne choisie → pas de message');
  attendre(demandeConfirmationProduits(1000), '[DEC-R52] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationProduits(999), '[DEC-R52] 999 lignes choisies → pas de question');
  attendre(
    questionProduitsNombreux(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[DEC-R52] texte de la question',
  );
  attendre(QUESTION_ENLEVER_ZONE === 'Supprimer ce enregistrement ?', '[DEC-R58] texte de la question');
  attendre(basculerProduit([1, 2], 3, false).join() === '3', 'clic simple : la seule ligne cliquée');
  attendre(basculerProduit([1, 2], 2, true).join() === '1', 'Ctrl+clic : la ligne choisie est retirée');
  attendre(basculerProduit([1], 4, true).join() === '1,4', 'Ctrl+clic : la ligne est ajoutée');
  attendre(produitsChoisisDansLOrdre([{ IDSV8_PRODUIT: 5 }, { IDSV8_PRODUIT: 3 }], [3, 5]).join() === '5,3', 'ordre de la table');
  attendre(trierProduits([{ IDSV8_PRODUIT: 5 }, { IDSV8_PRODUIT: 3 }]).map((ligne) => ligne.IDSV8_PRODUIT).join() === '3,5', 'tri par identifiant');
  attendre(rangProduit(9, 3) === 2 && rangProduit(-1, 3) === 0 && rangProduit(0, 0) === -1, 'parcours borné');
  attendre(
    champsProduitManquants(' ', 'Libellé') && champsProduitManquants('C', '') && !champsProduitManquants('C', 'L'),
    'Controle_Fiche_Local : code et libellé obligatoires',
  );
  const lues = zonesDuProduit([{ IDSV8_PRODUIT: 7, IDZONE_VITICOLE: 1, TAUX: 2 }, { IDSV8_PRODUIT: 8, IDZONE_VITICOLE: 2 }], 7);
  attendre(lues.length === 1 && !lues[0].nouvelle && lues[0].IDZONE_VITICOLE === '1', 'RADAffiche_Local : zones du produit seulement');
  attendre(zonesDuProduit([{ IDSV8_PRODUIT: 7 }], undefined).length === 0, 'sans produit, aucune zone');
  const ecrites = zonesAEcrire(
    [
      { cle: 'a', IDZONE_VITICOLE: '1', TAUX: '', nouvelle: true },
      { cle: 'b', IDZONE_VITICOLE: '', TAUX: '3', nouvelle: true },
      { cle: 'c', IDZONE_VITICOLE: '2', TAUX: '4', nouvelle: false },
    ],
    9,
  );
  attendre(ecrites.length === 1 && ecrites[0].IDSV8_PRODUIT === 9 && !('TAUX' in ecrites[0]), 'seules les lignes ajoutées avec une zone sont écrites');
}
