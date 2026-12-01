import {
  appliquerMouvement,
  exigerConfirmationsSuppression,
  exigerMotDePasse,
  inventairePosterieurExiste,
  mouvementDeSuppression,
  QUESTION_COMPTEURS,
  questionIrreversible,
  questionSuppression,
  verifierDrmPourSuppression,
  verifierNiveauAccorde,
} from './suppression-operation';
import { TYPE_OPERATION as T } from './types-operation';

const ENTREE = { PRODUIT_ENTREE: true, QTE_ENTREE: 10, QTE_ALCOOL_ENTREE: 4, QTE_PIQUETTE_ENTREE: 2 };
const SORTIE = { PRODUIT_ENTREE: false, QTE_SORTIE: 5, QTE_ALCOOL_SORTIE: 2, QTE_PIQUETTE_SORTIE: 1 };

describe('Supprime_Operation (règles pures)', () => {
  it('[COM-R6] sans mot de passe, la question « Mot de passe : » revient à l’interface', () => {
    expect(() => exigerMotDePasse('  ')).toThrow('Mot de passe :');
  });

  it('[COM-R6] niveau accordé hors de 1..3 refusé avec le message d’origine', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow('Accès protégé niveau 3 refusé.');
    expect(() => verifierNiveauAccorde(4, 3)).toThrow('Accès protégé niveau 3 refusé.');
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
  });

  it('[COM-R107] suppression refusée si la DRM du mois est déposée', () => {
    expect(() => verifierDrmPourSuppression('202503', '202503', '000000101')).toThrow(
      "Le dépôt de la DRM du mois de mars 2025 a déjà été validé.\nSuppression de l'opération N° 000000101 interdite",
    );
    expect(() => verifierDrmPourSuppression('202502', '202503', '000000101')).not.toThrow();
  });

  it('[COM-R107] distillation et repasse : confirmation des compteurs alcooliques, puis deux confirmations', () => {
    expect(() => exigerConfirmationsSuppression(T.Distillation, 'N1', {}, false)).toThrow(QUESTION_COMPTEURS);
    expect(() => exigerConfirmationsSuppression(T.Repasse, 'N1', { confirmeCompteurs: true }, false)).toThrow(questionSuppression('N1'));
    expect(() => exigerConfirmationsSuppression(T.Achat, 'N1', { confirme: true }, false)).toThrow(questionIrreversible('N1'));
    expect(() => exigerConfirmationsSuppression(T.Achat, 'N1', { confirme: true, confirmeIrreversible: true }, false)).not.toThrow();
  });

  it('[COM-R107] en mode silencieux (modification), aucune confirmation', () => {
    expect(() => exigerConfirmationsSuppression(T.Distillation, 'N1', {}, true)).not.toThrow();
  });

  it('[COM-R107] ventilation inverse des stocks selon le type d’opération', () => {
    expect(mouvementDeSuppression(T.Achat, ENTREE, false)).toEqual({ qte: -10, qteAlcool: -4, qtePiquette: -2 });
    expect(mouvementDeSuppression(T.Apport, ENTREE, false)).toEqual({ qte: -10, qteAlcool: -4, qtePiquette: 0 });
    expect(mouvementDeSuppression(T.Vente, SORTIE, false)).toEqual({ qte: 5, qteAlcool: 2, qtePiquette: 1 });
    expect(mouvementDeSuppression(T.Repasse, SORTIE, false)).toEqual({ qte: 5, qteAlcool: 2, qtePiquette: 0 });
    expect(mouvementDeSuppression(T.RelogementSortie, ENTREE, false)).toBeUndefined();
    expect(mouvementDeSuppression(T.RelogementEntree, SORTIE, false)).toBeUndefined();
    expect(mouvementDeSuppression(T.Inventaire, SORTIE, false)).toBe('recalcul');
    expect(mouvementDeSuppression(T.Achat, ENTREE, true)).toBeUndefined();
  });

  it('[COM-R107] mouvement ajouté au stock existant (Genere_Mouvement_Stock)', () => {
    expect(appliquerMouvement({ QTE: 100, QTE_ALCOOL: '40', QTE_PIQUETTE: null }, { qte: -10, qteAlcool: -4, qtePiquette: 0 })).toEqual({
      QTE: 90,
      QTE_ALCOOL: 36,
      QTE_PIQUETTE: 0,
    });
  });

  it('[COM-R107] inventaire postérieur du même produit, site et sous-entrepositaire (date strictement postérieure)', () => {
    const inventaire = { IDTYPE_OPERATION: 1, IDSITES_DISTILLERIES: 1, IDSOUS_ENTREPOSITAIRES: 1, DATE_MVT: '2025-04-01T10:00:00', produits: [7] };
    expect(inventairePosterieurExiste([inventaire], 7, 1, 1, '2025-03-14T10:00:00')).toBe(true);
    expect(inventairePosterieurExiste([inventaire], 7, 1, 1, '2025-04-01T10:00:00')).toBe(false);
    expect(inventairePosterieurExiste([inventaire], 8, 1, 1, '2025-03-14T10:00:00')).toBe(false);
  });
});
