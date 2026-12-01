import { BusinessError } from '../../../../core/errors/business-error';
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_CONTREPARTIE,
  MESSAGE_VALIDES,
  verifierSelectionNonVide,
  verifierSelectionSupprimable,
} from './suppression-mouvement';

describe('Suppression de mouvements de parts (Controle_Avant_Modifications)', () => {
  it('[COM-R37] une sélection contenant un mouvement de contrepartie est refusée', () => {
    expect(() => verifierSelectionSupprimable([{ NUM_ORDRE: '00011' }, { NUM_ORDRE: '00012' }])).toThrow(
      new BusinessError('invalid', 'La sélection possède des mouvements de contrepartie\nSuppression impossible'),
    );
  });

  it('[COM-R37] la contrepartie est signalée avant le mouvement validé', () => {
    expect(() => verifierSelectionSupprimable([{ NUM_ORDRE: '00012', MOUVEMENT_VALIDE: true }])).toThrow(MESSAGE_CONTREPARTIE);
  });

  it('[COM-R38] une sélection contenant un mouvement validé est refusée', () => {
    expect(() => verifierSelectionSupprimable([{ NUM_ORDRE: '00011', MOUVEMENT_VALIDE: false }, { NUM_ORDRE: '00021', MOUVEMENT_VALIDE: true }])).toThrow(
      new BusinessError('invalid', MESSAGE_VALIDES),
    );
  });

  it('[COM-R37] [COM-R38] des mouvements principaux non validés sont supprimables', () => {
    expect(() => verifierSelectionSupprimable([{ NUM_ORDRE: '00011', MOUVEMENT_VALIDE: false }])).not.toThrow();
  });

  it('Table_PARTS_HISTORIQUE_MVT.Supprimer l. 40 : une sélection vide est refusée', () => {
    expect(() => verifierSelectionNonVide(0)).toThrow(new BusinessError('invalid', MESSAGE_AUCUNE_LIGNE));
    expect(() => verifierSelectionNonVide(1)).not.toThrow();
  });
});
