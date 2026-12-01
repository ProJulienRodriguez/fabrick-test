import {
  libellePeriode,
  MESSAGE_INVENTAIRE_NON_CHOISI,
  PERIODE_INVENTAIRE,
  PERIODE_PREMIERE_OPERATION,
  pointDeDepart,
  questionRecalcul,
  verifierInventaireChoisi,
} from './recalcul-des-stocks';

describe('Recalcul des stocks (Fen_Recalcul_Stocks, RAD_VALIDE) : règles pures', () => {
  it('« depuis un inventaire » sans inventaire choisi (valeur mémorisée < 1) : la saisie est refusée', () => {
    for (const id of [0, -1, null, undefined]) {
      expect(() => verifierInventaireChoisi(PERIODE_INVENTAIRE, id)).toThrow(MESSAGE_INVENTAIRE_NON_CHOISI);
    }
  });

  it('« depuis un inventaire » avec un inventaire choisi (borne 1 incluse) : accepté', () => {
    expect(() => verifierInventaireChoisi(PERIODE_INVENTAIRE, 1)).not.toThrow();
  });

  it('« depuis la première opération » : aucun inventaire exigé', () => {
    expect(() => verifierInventaireChoisi(PERIODE_PREMIERE_OPERATION, 0)).not.toThrow();
  });

  it('question de confirmation d’origine, selon la période', () => {
    expect(questionRecalcul(libellePeriode(PERIODE_PREMIERE_OPERATION, ''))).toBe(
      'Confirmez-vous le recalcul des stocks depuis : La première opération',
    );
    expect(questionRecalcul(libellePeriode(PERIODE_INVENTAIRE, 'Inventaire de mars'))).toBe(
      "Confirmez-vous le recalcul des stocks depuis : L'inventaire : 'Inventaire de mars'",
    );
  });

  it('point de départ renvoyé : 0 depuis la première opération, l’inventaire sinon', () => {
    expect(pointDeDepart(PERIODE_PREMIERE_OPERATION, 101)).toBe(0);
    expect(pointDeDepart(PERIODE_INVENTAIRE, 101)).toBe(101);
  });
});
