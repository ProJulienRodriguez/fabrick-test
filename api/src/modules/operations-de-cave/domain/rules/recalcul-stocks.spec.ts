import { BusinessError } from '../../../../core/errors/business-error';
import { erreurSuppressionStocks, MESSAGE_SUPPRESSION_STOCKS_ECHOUEE, stockAu, stocksRecalcules, type OperationPourStock } from './recalcul-stocks';
import { TYPE_OPERATION as T } from './types-operation';

const cle = { IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1 };
const achat = (id: number, date: string, qte: number, produit = 1): OperationPourStock => ({
  ...cle, IDOPERATIONS_ENTETES: id, IDTYPE_OPERATION: T.Achat, DATE_MVT: date,
  lignes: [{ IDPRODUITS: produit, PRODUIT_ENTREE: true, QTE_ENTREE: qte, QTE_ALCOOL_ENTREE: qte / 10, QTE_PIQUETTE_ENTREE: 0 }],
});
const inventaire = (id: number, date: string | Date, qte: number): OperationPourStock => ({
  ...cle, IDOPERATIONS_ENTETES: id, IDTYPE_OPERATION: T.Inventaire, DATE_MVT: date,
  lignes: [{ IDPRODUITS: 1, PRODUIT_ENTREE: false, QTE_CONSTATEE: qte, QTE_ALCOOL_CONSTATEE: qte / 10, QTE_PIQUETTE_CONSTATEE: 0 }],
});
const qte = (lignes: ReturnType<typeof stockAu>, produit = 1) => lignes.find((l) => Number(l.IDPRODUITS) === produit)?.QTE;

describe('Req_Stock_AU déduite (hypothèse du référent)', () => {
  const operations = [
    achat(1, '2025-03-01T08:00:00', 10),
    inventaire(2, '2025-03-10T08:00:00', 100),
    achat(3, '2025-03-10T08:00:00', 7), // même instant que l'inventaire : exclu (borne basse stricte)
    achat(4, '2025-03-15T08:00:00', 5),
    achat(5, '2025-03-31T23:59:59', 2),
  ];

  it('[COM-R108] dernier inventaire jusqu’à la date, puis mouvements strictement postérieurs jusqu’à la date incluse', () => {
    expect(qte(stockAu(operations, undefined))).toBe(107);
    expect(qte(stockAu(operations, '2025-03-15T08:00:00'))).toBe(105);
    expect(qte(stockAu(operations, '2025-03-14T08:00:00'))).toBe(100);
    expect(qte(stockAu(operations, '2025-03-09T08:00:00'))).toBe(10);
    expect(qte(stockAu(operations, ''))).toBe(107);
  });

  it('[COM-R108] à date égale, l’inventaire de plus grand identifiant ; date lue en base (Date) acceptée', () => {
    const egaux = [inventaire(8, new Date('2025-03-10T08:00:00'), 80), inventaire(9, '2025-03-10T08:00:00', 90), achat(10, '2025-03-11T08:00:00', 1)];
    expect(qte(stockAu(egaux, undefined))).toBe(91);
  });

  it('[COM-R108] sans inventaire, aucune borne basse ; une ligne par clé, même à zéro ; filtres facultatifs', () => {
    const lignes = stockAu([achat(1, '2025-01-01T00:00:00', 4), achat(2, '2025-02-01T00:00:00', 4, 2), inventaire(3, '2025-02-02T00:00:00', 0)], undefined);
    expect(lignes).toHaveLength(2);
    expect(lignes).toEqual(
      expect.arrayContaining([
        { IDPRODUITS: 1, ...cle, QTE: 0, QTE_PIQUETTE: 0, QTE_ALCOOL_PUISSANCE: 0 },
        { IDPRODUITS: 2, ...cle, QTE: 4, QTE_PIQUETTE: 0, QTE_ALCOOL_PUISSANCE: 0.4 },
      ]),
    );
    expect(stockAu(operations, undefined, { produit: 2 })).toEqual([]);
    expect(stockAu(operations, undefined, { produit: 1, site: 1, sousEntrepositaire: 1 })).toHaveLength(1);
  });
});

describe('Recalcule_Stocks (règles pures)', () => {
  it('[COM-R108] une ligne de stock par ligne de Req_Stock_AU, l’alcool pris sur QTE_ALCOOL_PUISSANCE', () => {
    expect(
      stocksRecalcules([{ IDPRODUITS: '7', IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 2, QTE: '12.5', QTE_PIQUETTE: null, QTE_ALCOOL_PUISSANCE: 5 }]),
    ).toEqual([{ IDPRODUITS: 7, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 2, QTE: 12.5, QTE_PIQUETTE: 0, QTE_ALCOOL: 5 }]);
    expect(stocksRecalcules([])).toEqual([]);
  });

  it('[COM-R108] HSupprimeTout en échec : « Suppression des lignes de stocks échouées, opération abandonnée » et le motif', () => {
    expect(MESSAGE_SUPPRESSION_STOCKS_ECHOUEE).toBe('Suppression des lignes de stocks échouées, opération abandonnée');
    expect(erreurSuppressionStocks(new BusinessError('invalid', 'Valeur refusée.'))).toMatchObject({
      category: 'invalid',
      message: 'Suppression des lignes de stocks échouées, opération abandonnée\nValeur refusée.',
    });
    const imprevue = new Error('panne');
    expect(erreurSuppressionStocks(imprevue)).toBe(imprevue);
  });
});
