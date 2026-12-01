import { MESSAGE_LIGNE_EXISTANTE, QUESTION_PRODUIT_NON_VIN } from './composition-produits';
import { lignesNouvelles, planifierComposition, preparerComposition } from './enregistrement-composition';

const existantes = [
  { IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN: 10, IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: 20, IDZONE_VITICOLE: 0, DEGMINI: 8, DEGMAXI: 12, DEGOBL: false },
  { IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN: 11, IDAPPORT_TYPE: 5, IDPRODUITS: 21 },
];

describe('Enregistrement de la composition (Fiche_APPORT_TYPE.RADApres_Enregistrement)', () => {
  it('RADApres_Enregistrement : met à jour les lignes retrouvées, supprime les autres, crée les nouvelles', () => {
    const plan = planifierComposition(5, existantes, [
      { IDTYPEVIN: 1, IDPRODUITS: 20, DEGMINI: 9, DEGMAXI: 13, DEGOBL: true },
      { IDPRODUITS: 22, IDZONE_VITICOLE: 3, DEGMINI: 0 },
    ]);
    expect(plan.modifications).toEqual([{ id: '10', valeurs: { DEGMINI: 9, DEGMAXI: 13, DEGOBL: true } }]);
    expect(plan.suppressions).toEqual(['11']);
    expect(plan.creations).toEqual([{ IDPRODUITS: 22, IDZONE_VITICOLE: 3, DEGMINI: 0, IDAPPORT_TYPE: 5 }]);
  });

  it('RADApres_Enregistrement : une composition vide supprime toutes les lignes du type d’apport', () => {
    expect(planifierComposition(5, existantes, [])).toEqual({ modifications: [], suppressions: ['10', '11'], creations: [] });
  });

  it('lignes nouvelles : celles dont la clé n’existe pas encore', () => {
    expect(lignesNouvelles([{ IDTYPEVIN: 1, IDPRODUITS: 20 }, { IDPRODUITS: 30 }], existantes)).toEqual([{ IDPRODUITS: 30 }]);
  });

  it('AjouterModifier_Selection l. 64 : une ligne ajoutée avec un produit non vin et un type de vin demande confirmation', () => {
    expect(() => preparerComposition([{ IDTYPEVIN: 2, IDPRODUITS: 30 }], existantes, new Map([[30, 'M']]), false)).toThrow(QUESTION_PRODUIT_NON_VIN);
  });

  it('AjouterModifier_Selection l. 64 : confirmée, la ligne ajoutée perd son type de vin', () => {
    expect(preparerComposition([{ IDTYPEVIN: 2, IDPRODUITS: 30 }], existantes, new Map([[30, 'M']]), true)).toEqual([{ IDTYPEVIN: 0, IDPRODUITS: 30 }]);
  });

  it('AjouterModifier_Selection l. 64 : une ligne déjà enregistrée n’est pas recontrôlée', () => {
    expect(preparerComposition([{ IDTYPEVIN: 1, IDPRODUITS: 20 }], existantes, new Map([[20, 'M']]), false)).toEqual([{ IDTYPEVIN: 1, IDPRODUITS: 20 }]);
  });

  it('« Cette ligne existe déjà » : deux lignes de même clé dans la composition sont refusées', () => {
    expect(() => preparerComposition([{ IDPRODUITS: 30 }, { IDPRODUITS: 30, DEGMINI: 2 }], existantes, new Map(), false)).toThrow(MESSAGE_LIGNE_EXISTANTE);
  });

  it('« Cette ligne existe déjà » : la ligne privée de son type de vin ne doit pas doubler une ligne sans type de vin', () => {
    expect(() =>
      preparerComposition([{ IDPRODUITS: 30 }, { IDTYPEVIN: 2, IDPRODUITS: 30 }], existantes, new Map([[30, 'M']]), true),
    ).toThrow(MESSAGE_LIGNE_EXISTANTE);
  });
});
