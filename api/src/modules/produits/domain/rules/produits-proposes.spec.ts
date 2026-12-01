import { CATEGORIE_PRODUIT_MATIERE_PREMIERE, produitsProposes } from './produits-proposes';

const douanes = [
  { IDPRODUITS_DOUANES: 1, ID_CATEGORIE_PRODUIT: 1 },
  { IDPRODUITS_DOUANES: 2, ID_CATEGORIE_PRODUIT: 3 },
];
const produits = [
  { IDPRODUITS: 10, CODE_PRODUIT: 'VIN', LIBELLE: 'Vin de distillation', TypeMLV: 'V', ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
  { IDPRODUITS: 11, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc de raisin', TypeMLV: 'M', ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
  { IDPRODUITS: 12, CODE_PRODUIT: 'EDV', LIBELLE: 'Eau-de-vie', TypeMLV: 'V', ESTINACTIF: false, IDPRODUITS_DOUANES: 2 },
  { IDPRODUITS: 13, CODE_PRODUIT: 'INA', LIBELLE: 'Ancien vin', TypeMLV: 'V', ESTINACTIF: true, IDPRODUITS_DOUANES: 1 },
  { IDPRODUITS: 14, CODE_PRODUIT: 'SANS', LIBELLE: 'Sans type', TypeMLV: '', ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
  { IDPRODUITS: 15, CODE_PRODUIT: 'NUL', LIBELLE: 'Type absent', TypeMLV: null, ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
  { IDPRODUITS: 16, CODE_PRODUIT: 'NODOU', LIBELLE: 'Sans produit douane', TypeMLV: 'V', ESTINACTIF: false, IDPRODUITS_DOUANES: null },
];

describe('Liste « Produit » de la sélection (Fiche_APPORT_TYPE.AjouterModifier_Selection l. 978-984)', () => {
  it('garde les produits avec produit douane, un TypeMLV non vide et actifs, triés par libellé', () => {
    expect(produitsProposes(produits, douanes, undefined).map((p) => p.IDPRODUITS)).toEqual([12, 11, 10]);
  });

  it('filtre sur la catégorie « matière première » du produit douane quand sa valeur est connue', () => {
    expect(produitsProposes(produits, douanes, 1).map((p) => p.CODE_PRODUIT)).toEqual(['MARC', 'VIN']);
  });

  it('catégorie « matière première » inconnue (hypothèse du registre L2) : filtre inactif', () => {
    expect(CATEGORIE_PRODUIT_MATIERE_PREMIERE).toBeUndefined();
  });
});
