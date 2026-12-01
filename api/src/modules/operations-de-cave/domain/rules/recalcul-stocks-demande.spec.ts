import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import {
  dateHeureDeRecalcul,
  dateHeureVersChaine,
  exigerConfirmationRecalcul,
  MESSAGE_STOCKS_EN_COURS,
  questionRecalcul,
  verifierStocksDisponibles,
} from './recalcul-stocks-demande';

describe('Recalcul des stocks à la demande (Recalcule_Stocks non silencieux)', () => {
  it('[COM-R232] sans Oui, « Confirmez-vous le recalcul des stocks au : JJ/MM/AAAA HH:MM:SS » (409)', () => {
    expect(() => exigerConfirmationRecalcul(false, '2025-03-14T10:30:00')).toThrow(
      expect.objectContaining({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE, message: 'Confirmez-vous le recalcul des stocks au : 14/03/2025 10:30:00' }),
    );
  });

  it('[COM-R232] sur Oui, le recalcul est permis', () => {
    expect(() => exigerConfirmationRecalcul(true, '2025-03-14T10:30:00')).not.toThrow();
  });

  it('[COM-R232] date-heure invalide : la question porte une date vide (DateHeure_Vers_Chaine renvoie "")', () => {
    expect(questionRecalcul('2025-02-30T10:00:00')).toBe('Confirmez-vous le recalcul des stocks au : ');
    expect(dateHeureVersChaine('n’importe quoi')).toBe('');
    expect(dateHeureVersChaine('2025-03-14')).toBe('14/03/2025 00:00:00');
  });

  it('date vide : gDate du jour à 00:00:00, utilisée pour la question et pour les bornes des requêtes', () => {
    expect(dateHeureDeRecalcul('', new Date(2026, 10, 29, 15, 42, 7))).toEqual({ affichee: '2026-11-29T00:00:00', borne: '2026-11-29T00:00:00' });
    expect(dateHeureDeRecalcul(undefined, new Date(2026, 0, 5, 8))).toEqual({ affichee: '2026-01-05T00:00:00', borne: '2026-01-05T00:00:00' });
  });

  it('date fournie : affichée telle quelle, dDateHeure non affecté (aucune borne haute)', () => {
    expect(dateHeureDeRecalcul('2025-03-14T10:30:00', new Date(2026, 10, 29))).toEqual({ affichee: '2025-03-14T10:30:00', borne: undefined });
  });

  it('verrou des stocks déjà tenu : « Un autre poste est en cours de traitement sur les stocks, opération abandonnée » (409)', () => {
    expect(() => verifierStocksDisponibles(false)).toThrow(expect.objectContaining({ category: 'conflict', message: MESSAGE_STOCKS_EN_COURS }));
    expect(() => verifierStocksDisponibles(true)).not.toThrow();
  });
});
