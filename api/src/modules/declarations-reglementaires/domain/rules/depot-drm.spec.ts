import { BusinessError } from '../../../../core/errors/business-error';
import {
  etatDepotDrm,
  exigerMotDePasse,
  moisApresDevalidation,
  prochainMoisDrm,
  questionDevalidationDepot,
  questionValidationDepot,
  verifierAnneeDuDepot,
  verifierMoisDuDepot,
  verifierMoisNonFutur,
  verifierNiveauAccorde,
} from './depot-drm';

const AUJOURDHUI = new Date(2025, 2, 15); // 15 mars 2025

describe('Validation du dépôt de la DRM (Fen_DRMDepot)', () => {
  it('Renvoi_DernierMoisValide : sans dépôt, première clôture, mois validé = mois du jour − 2, « Aucun »', () => {
    expect(etatDepotDrm('', AUJOURDHUI)).toEqual({
      dernierMoisValide: '202501',
      premiereCloture: true,
      moisAValider: '202502',
      libelleMoisValide: 'Aucun',
      libelleMoisAValider: 'février 2025',
    });
  });

  it('Renvoi_DernierMoisValide : avec un dépôt, mois à valider = dépôt + 1 (passage d’année)', () => {
    expect(etatDepotDrm('202412', AUJOURDHUI)).toMatchObject({
      dernierMoisValide: '202412',
      premiereCloture: false,
      moisAValider: '202501',
      libelleMoisValide: 'décembre 2024',
      libelleMoisAValider: 'janvier 2025',
    });
    expect(prochainMoisDrm('202412')).toBe('202501');
    expect(prochainMoisDrm('')).toBe('');
  });

  it('[DR-R1] [DR-R6] un mois hors 1..12 est refusé : « Mois invalide » (bornes incluses)', () => {
    expect(() => verifierMoisDuDepot('202513')).toThrow(new BusinessError('invalid', 'Mois invalide'));
    expect(() => verifierMoisDuDepot('202500')).toThrow('Mois invalide');
    expect(() => verifierMoisDuDepot('202501')).not.toThrow();
    expect(() => verifierMoisDuDepot('202512')).not.toThrow();
  });

  it('[DR-R2] [DR-R7] une année hors 1980..2100 est refusée : « Mois invalide » (bornes incluses)', () => {
    expect(() => verifierAnneeDuDepot('197912')).toThrow(new BusinessError('invalid', 'Mois invalide'));
    expect(() => verifierAnneeDuDepot('210101')).toThrow('Mois invalide');
    expect(() => verifierAnneeDuDepot('198001')).not.toThrow();
    expect(() => verifierAnneeDuDepot('210012')).not.toThrow();
  });

  it('[DR-R3] un mois à valider postérieur au mois du jour est refusé ; le mois du jour est accepté', () => {
    expect(() => verifierMoisNonFutur('202504', AUJOURDHUI)).toThrow(
      new BusinessError('invalid', 'Mois de régie actuel mars 2025\nValidation dépôt DRM pour le mois de avril 2025 non autorisé !'),
    );
    expect(() => verifierMoisNonFutur('202503', AUJOURDHUI)).not.toThrow();
  });

  it('[DR-R4] [DR-R8] questions de confirmation d’origine', () => {
    expect(questionValidationDepot('202502')).toBe('Confirmez-vous la validation du dépôt de DRM pour le mois de février 2025 ?');
    expect(questionDevalidationDepot('202501')).toBe('Confirmez-vous la dévalidation du dépôt de DRM du mois de janvier 2025 ?');
  });

  it('RAD_DEVALIDE : le dernier mois validé recule d’un mois (passage d’année)', () => {
    expect(moisApresDevalidation('202501')).toBe('202412');
  });

  it('[DR-R5] [COM-R6] Demande_Autorisation(3) : niveau nul ou supérieur refusé, mot de passe vide renvoyé à l’interface', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
    expect(() => verifierNiveauAccorde(4, 3)).toThrow('Accès protégé niveau 3 refusé.');
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
    expect(() => exigerMotDePasse('  ')).toThrow(new BusinessError('conflict', 'Mot de passe :', 'autorisation_requise'));
  });
});
