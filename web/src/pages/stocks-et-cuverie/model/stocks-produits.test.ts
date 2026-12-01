/*
 * Vérification du modèle de la liste des stocks de produit (même convention que cuves.test.ts : la fonction lève une
 * erreur au premier cas faux).
 */
import {
  AUCUNE_LIGNE_STOCK,
  aucunStockChoisi,
  basculerStock,
  filtrerStocks,
  joindreStocks,
  optionsSousEntrepositaires,
  pageDe,
  rechercherStocks,
  rupture,
  trierStocks,
  type LigneStock,
} from './stocks-produits';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function lignesDEssai(): LigneStock[] {
  return joindreStocks({
    stocks: [
      { IDSTOCKS_PRODUITS: 1, IDPRODUITS: 10, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 2, QTE: 5 },
      { IDSTOCKS_PRODUITS: 2, IDPRODUITS: 11, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, QTE: 3 },
      { IDSTOCKS_PRODUITS: 3, IDPRODUITS: 10, IDSITES_DISTILLERIES: 2, IDSOUS_ENTREPOSITAIRES: 0, QTE: 1 },
    ],
    produits: [
      { IDPRODUITS: 10, CODE_PRODUIT: 'B', LIBELLE: 'Produit B', IDUNITES_STOCKAGES_1: 7, IDUNITES_STOCKAGES_2: 8, IDPRODUITS_DOUANES: 4 },
      { IDPRODUITS: 11, CODE_PRODUIT: 'A', LIBELLE: 'Produit A' },
    ],
    sites: [
      { IDSITES_DISTILLERIES: 1, CODE_SITE: 'S1', LIBELLE: 'Site un' },
      { IDSITES_DISTILLERIES: 2, CODE_SITE: 'S2', LIBELLE: 'Site deux' },
    ],
    sousEntrepositaires: [
      { IDSOUS_ENTREPOSITAIRES: 1, IDSITES_DISTILLERIES: 1, CODE_SOUS_ENTREPOSITAIRE: 'E1', LIBELLE: 'Entrepôt Y' },
      { IDSOUS_ENTREPOSITAIRES: 2, IDSITES_DISTILLERIES: 1, CODE_SOUS_ENTREPOSITAIRE: 'E2', LIBELLE: 'Entrepôt X' },
    ],
    unites: [
      { IDUNITES_STOCKAGES: 7, LIBELLE: 'hl' },
      { IDUNITES_STOCKAGES: 8, LIBELLE: 'kg' },
    ],
    produitsDouanes: [{ IDPRODUITS_DOUANES: 4, LIBELLE: 'Douane B', ID_CATEGORIE_PRODUIT: 9 }],
  });
}

export function verifierStocksProduits(): void {
  const lignes = lignesDEssai();
  const premiere = lignes[0];
  attendre(premiere?.LIBELLE_SITE === 'Site un' && premiere.CODE_SOUS_ENTREPOSITAIRE === 'E2', 'jointure du site et du sous-entrepositaire');
  attendre(premiere?.Libelle_UNITES_STOCKAGES_1 === 'hl' && premiere.Libelle_UNITES_STOCKAGES_2 === 'kg', 'jointure des unités du produit');
  attendre(premiere?.Libelle_PRODUIT_DOUANE === 'Douane B' && premiere.ID_CATEGORIE_PRODUIT === 9, 'jointure du produit douane');
  attendre(lignes[2]?.RUPTURE === 'Site deux', 'rupture sans sous-entrepositaire : pas de séparateur');
  attendre(rupture('Site un', 'Entrepôt X') === 'Site un Entrepôt X', 'rupture : site puis sous-entrepositaire');

  const triees = trierStocks(lignes).map((l) => l.IDSTOCKS_PRODUITS).join(',');
  attendre(triees === '3,1,2', 'tri par rupture puis par code produit');

  attendre(filtrerStocks(lignes, 0, 0).length === 3, 'aucun filtre : toutes les lignes');
  attendre(filtrerStocks(lignes, 1, 0).length === 2, 'filtre par site');
  attendre(filtrerStocks(lignes, 1, 1).map((l) => l.IDSTOCKS_PRODUITS).join(',') === '2', 'filtre par site et sous-entrepositaire');
  attendre(optionsSousEntrepositaires([{ IDSOUS_ENTREPOSITAIRES: 5, IDSITES_DISTILLERIES: 3, LIBELLE: 'Z' }], 1).length === 0, 'sous-entrepositaires du site choisi');
  attendre(rechercherStocks(lignes, 'produit a').length === 1, 'recherche sur le code ou le libellé du produit');

  const beaucoup = Array.from({ length: 120 }, (_, rang) => ({ ...premiere, IDSTOCKS_PRODUITS: rang + 1 }) as LigneStock);
  const page = pageDe(beaucoup, 2);
  attendre(page.lignes.length === 20 && page.debut === 101 && page.fin === 120, 'dernière page de 50 lignes au plus');
  attendre(pageDe(beaucoup, 0).lignes.length === 50, 'page de 50 lignes au plus');
  attendre(pageDe([], 3).debut === 0, 'liste vide : page vide');
}

/** [STO-R21] Supprimer sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ». */
export function verifierRegleStoR21(): void {
  attendre(aucunStockChoisi(0), '[STO-R21] aucune ligne choisie');
  attendre(!aucunStockChoisi(1), '[STO-R21] une ligne choisie');
  attendre(AUCUNE_LIGNE_STOCK === 'Aucune ligne sélectionnée dans la liste en cours', '[STO-R21] message d\'origine');
}

/** Sélection de la table : clic = ligne seule ; Ctrl+clic = ajoute ou retire. */
export function verifierSelectionStocks(): void {
  attendre(basculerStock([1, 2], 3, false).join(',') === '3', 'clic : ligne seule');
  attendre(basculerStock([1, 2], 2, true).join(',') === '1', 'Ctrl+clic : retire la ligne');
}
