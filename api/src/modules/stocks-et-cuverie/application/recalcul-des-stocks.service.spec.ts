import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { MESSAGE_INVENTAIRE_INTROUVABLE, MESSAGE_INVENTAIRE_NON_CHOISI } from '../domain/rules/recalcul-des-stocks';
import { InventairesEnMemoire } from '../infrastructure/persistence/inventaires.adapter';
import { RecalculDesStocksService } from './recalcul-des-stocks.service';

/** Inventaires fictifs (libellés de test). */
const INVENTAIRES = [
  { IDOPERATIONS_ENTETES: 101, LIBELLE_OPERATION: 'Inventaire de test' },
  { IDOPERATIONS_ENTETES: 120, LIBELLE_OPERATION: 'Inventaire de fin de campagne' },
];

const monter = (): RecalculDesStocksService => new RecalculDesStocksService(new InventairesEnMemoire(INVENTAIRES));

describe('RecalculDesStocksService (Recalcul des stocks, Fen_Recalcul_Stocks)', () => {
  it('la liste des inventaires renvoie les inventaires de la base', async () => {
    await expect(monter().inventairesProposes()).resolves.toEqual(INVENTAIRES);
  });

  it('« Valider » depuis un inventaire sans inventaire choisi : refusé, aucune question posée', async () => {
    await expect(monter().valider({ periode: 2, idInventaire: 0, confirme: true })).rejects.toMatchObject({
      category: 'invalid',
      message: MESSAGE_INVENTAIRE_NON_CHOISI,
    });
  });

  it('« Valider » sans confirmation : question d’origine « depuis : La première opération »', async () => {
    await expect(monter().valider({ periode: 1 })).rejects.toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Confirmez-vous le recalcul des stocks depuis : La première opération',
    });
  });

  it('« Valider » depuis un inventaire sans confirmation : question d’origine avec le libellé de l’inventaire', async () => {
    await expect(monter().valider({ periode: 2, idInventaire: 120 })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: "Confirmez-vous le recalcul des stocks depuis : L'inventaire : 'Inventaire de fin de campagne'",
    });
  });

  it('confirmé depuis la première opération : renvoie 0', async () => {
    await expect(monter().valider({ periode: 1, idInventaire: 101, confirme: true })).resolves.toEqual({ IDOPERATIONS_ENTETES: 0 });
  });

  it('confirmé depuis un inventaire : renvoie l’inventaire choisi', async () => {
    await expect(monter().valider({ periode: 2, idInventaire: 101, confirme: true })).resolves.toEqual({ IDOPERATIONS_ENTETES: 101 });
  });

  it('un identifiant qui n’est pas un inventaire proposé est refusé (introuvable)', async () => {
    await expect(monter().valider({ periode: 2, idInventaire: 999, confirme: true })).rejects.toMatchObject({
      category: 'not_found',
      message: MESSAGE_INVENTAIRE_INTROUVABLE,
    });
  });
});
