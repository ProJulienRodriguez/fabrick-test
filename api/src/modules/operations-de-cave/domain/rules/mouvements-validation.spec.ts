import { mouvementDeValidation, stockApresInventaire } from './mouvements-validation';
import { mouvementDeSuppression } from './suppression-operation';
import { TYPE_OPERATION as T } from './types-operation';

const ENTREE = { PRODUIT_ENTREE: true, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 2 };
const SORTIE = { PRODUIT_ENTREE: false, QTE_SORTIE: 5, QTE_ALCOOL_SORTIE: 2, QTE_PIQUETTE_SORTIE: 1 };

describe('Ventilation des stocks à la validation (hypothèse (c) du référent)', () => {
  it('entrées : + quantités, piquette selon le type, aucun mouvement en relogement sortie et vente', () => {
    expect(mouvementDeValidation(T.Achat, ENTREE, false)).toEqual({ qte: 10, qteAlcool: 4, qtePiquette: 2 });
    expect(mouvementDeValidation(T.Apport, ENTREE, false)).toEqual({ qte: 10, qteAlcool: 4, qtePiquette: 0 });
    expect(mouvementDeValidation(T.RelogementSortie, ENTREE, false)).toBeUndefined();
    expect(mouvementDeValidation(T.Vente, ENTREE, false)).toBeUndefined();
  });

  it('sorties : − quantités, piquette selon le type, aucun mouvement en relogement entrée, apport et achat', () => {
    expect(mouvementDeValidation(T.Vente, SORTIE, false)).toEqual({ qte: -5, qteAlcool: -2, qtePiquette: -1 });
    expect(mouvementDeValidation(T.Embouteillage, SORTIE, false)).toEqual({ qte: -5, qteAlcool: -2, qtePiquette: 0 });
    for (const type of [T.RelogementEntree, T.Apport, T.Achat]) expect(mouvementDeValidation(type, SORTIE, false)).toBeUndefined();
  });

  it('inventaire postérieur : aucun mouvement', () => {
    expect(mouvementDeValidation(T.Achat, ENTREE, true)).toBeUndefined();
  });

  it('chaque mouvement est l’inverse exact de celui de Supprime_Operation, pour tous les types hors inventaire', () => {
    const types = Object.values(T).filter((t) => t !== T.Inventaire);
    for (const type of types) {
      for (const ligne of [ENTREE, SORTIE]) {
        const aller = mouvementDeValidation(type, ligne, false);
        const retour = mouvementDeSuppression(type, ligne, false);
        if (aller === undefined || 'inventaire' in aller || retour === undefined || retour === 'recalcul') {
          expect([aller, retour]).toEqual([undefined, undefined]);
        } else {
          expect(aller.qte + retour.qte).toBe(0);
          expect(aller.qteAlcool + retour.qteAlcool).toBe(0);
          expect(aller.qtePiquette + retour.qtePiquette).toBeCloseTo(0);
        }
      }
    }
  });

  it('inventaire (déduction) : le stock prend les quantités constatées ; à 0, la ligne de stock est supprimée', () => {
    const constate = mouvementDeValidation(T.Inventaire, { QTE_CONSTATEE: 30, QTE_ALCOOL_CONSTATEE: 12, QTE_PIQUETTE_CONSTATEE: 0 }, false);
    expect(constate).toEqual({ inventaire: true, qte: 30, qteAlcool: 12, qtePiquette: 0 });
    expect(stockApresInventaire({ inventaire: true, qte: 30, qteAlcool: 12, qtePiquette: 0 })).toEqual({ QTE: 30, QTE_ALCOOL: 12, QTE_PIQUETTE: 0 });
    expect(stockApresInventaire({ inventaire: true, qte: 0, qteAlcool: 3, qtePiquette: 0 })).toBe('supprimer');
  });
});
