import { estUnFluide, estUnLiquide, estUnSolide } from './type-produit';

describe('Type de produit (PRODUITS.TypeMLV)', () => {
  it('Renvoyer_Produit_Est_un_Liquide : ni marc (M) ni autre solide (S) ; un type vide compte comme liquide', () => {
    expect(['M', 'S'].map(estUnLiquide)).toEqual([false, false]);
    expect(['V', 'L', 'F', ''].map(estUnLiquide)).toEqual([true, true, true, true]);
  });

  it('Actualiser_Feux SELON TypeMLV : M et S sont pesés, F, L et V mesurés en volume, un type vide ni l’un ni l’autre', () => {
    expect(['M', 'S', 'F', 'L', 'V', ''].map(estUnSolide)).toEqual([true, true, false, false, false, false]);
    expect(['M', 'S', 'F', 'L', 'V', ''].map(estUnFluide)).toEqual([false, false, true, true, true, false]);
  });
});
