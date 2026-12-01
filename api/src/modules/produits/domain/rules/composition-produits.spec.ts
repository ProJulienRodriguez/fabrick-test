import { ConfirmationRequise } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import {
  cleComposition,
  cleModifiee,
  controlerProduitVin,
  estProduitVin,
  MESSAGE_LIGNE_EXISTANTE,
  QUESTION_PRODUIT_NON_VIN,
  verifierLigneUnique,
} from './composition-produits';

describe('Composition des produits d’un type d’apport (Fiche_APPORT_TYPE)', () => {
  describe('AjouterModifier_Selection l. 64 — produit non vin lié à un type de vin', () => {
    it('demande la confirmation d’origine pour un produit non vin avec un type de vin', () => {
      const appel = (): unknown => controlerProduitVin({ IDTYPEVIN: 3, IDPRODUITS: 7 }, 'M', false);
      expect(appel).toThrow(ConfirmationRequise);
      expect(appel).toThrow(QUESTION_PRODUIT_NON_VIN);
    });

    it('sur Oui, enregistre la ligne sans type de vin (nIdType = 0)', () => {
      expect(controlerProduitVin({ IDTYPEVIN: 3, IDPRODUITS: 7, IDZONE_VITICOLE: 2 }, 'M', true)).toEqual({
        IDTYPEVIN: 0,
        IDPRODUITS: 7,
        IDZONE_VITICOLE: 2,
      });
    });

    it('accepte un produit vin, en comparaison souple (~=) : casse et espaces ignorés', () => {
      expect(controlerProduitVin({ IDTYPEVIN: 3, IDPRODUITS: 7 }, ' v ', false)).toEqual({ IDTYPEVIN: 3, IDPRODUITS: 7 });
      expect(estProduitVin('V')).toBe(true);
      expect(estProduitVin('L')).toBe(false);
    });

    it('ne s’applique pas sans type de vin (0 ou vide)', () => {
      expect(controlerProduitVin({ IDTYPEVIN: 0, IDPRODUITS: 7 }, 'M', false)).toEqual({ IDTYPEVIN: 0, IDPRODUITS: 7 });
      expect(controlerProduitVin({ IDPRODUITS: 7 }, 'M', false)).toEqual({ IDPRODUITS: 7 });
    });

    it('ne s’applique pas à un produit introuvable (TypeMLV non lu)', () => {
      expect(controlerProduitVin({ IDTYPEVIN: 3, IDPRODUITS: 7 }, undefined, false)).toEqual({ IDTYPEVIN: 3, IDPRODUITS: 7 });
    });

    it('un TypeMLV vide n’est pas un produit vin', () => {
      expect(() => controlerProduitVin({ IDTYPEVIN: 3, IDPRODUITS: 7 }, '', false)).toThrow(QUESTION_PRODUIT_NON_VIN);
    });
  });

  describe('AjouterModifier_Selection — « Cette ligne existe déjà »', () => {
    it('refuse une ligne de même type de vin, produit et zone', () => {
      const appel = (): void => verifierLigneUnique({ IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: 3 }, [{ IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: 3 }]);
      expect(appel).toThrow(BusinessError);
      expect(appel).toThrow(MESSAGE_LIGNE_EXISTANTE);
    });

    it('compare « aucun » (0, null, absent) comme une même valeur', () => {
      expect(() => verifierLigneUnique({ IDTYPEVIN: 0, IDPRODUITS: 2 }, [{ IDTYPEVIN: null as unknown as number, IDPRODUITS: 2, IDZONE_VITICOLE: 0 }])).toThrow(
        MESSAGE_LIGNE_EXISTANTE,
      );
    });

    it('accepte une ligne qui diffère par la zone', () => {
      expect(() => verifierLigneUnique({ IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: 4 }, [{ IDTYPEVIN: 1, IDPRODUITS: 2, IDZONE_VITICOLE: 3 }])).not.toThrow();
    });
  });

  it('clé de la composition : type de vin, produit, zone ; une modification des degrés ne change pas la clé', () => {
    expect(cleComposition({ IDTYPEVIN: 1, IDPRODUITS: '2' as unknown as number })).toBe('1;2;0');
    expect(cleModifiee({ IDPRODUITS: 2, DEGMINI: 8 }, { IDPRODUITS: 2, DEGMINI: 9 })).toBe(false);
    expect(cleModifiee({ IDPRODUITS: 2 }, { IDPRODUITS: 5 })).toBe(true);
  });
});
