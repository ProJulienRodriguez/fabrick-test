import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { AutorisationEnMemoire } from '../../../core/securite/autorisation';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { FixedClock } from '../../../core/time/clock';
import { DepotDrmService } from './depot-drm.service';

const AUJOURDHUI = new Date(2025, 2, 15); // 15 mars 2025

/** Paramètre « Dossier[Options] » DRMDEPOTAAAAMM (valeur fictive de test) et mot de passe de niveau 3 fictif. */
function monter(depot: string) {
  const parametres = new ParametresEnMemoire([['Dossier[Options]', 'DRMDEPOTAAAAMM', depot]]);
  const service = new DepotDrmService(
    parametres,
    new AutorisationEnMemoire([
      ['mot-de-passe-niveau-3', 3],
      ['mot-de-passe-niveau-4', 4],
    ]),
    new FixedClock(AUJOURDHUI),
  );
  return { parametres, service };
}

describe('DepotDrmService (validation du dépôt de la DRM)', () => {
  it('l’ouverture affiche le dernier mois validé et le mois à valider', async () => {
    const { service } = monter('202501');
    await expect(service.lire()).resolves.toEqual({
      dernierMoisValide: '202501',
      premiereCloture: false,
      moisAValider: '202502',
      libelleMoisValide: 'janvier 2025',
      libelleMoisAValider: 'février 2025',
      prochainMoisDrm: '202502',
      libelleMoisRegie: 'mars 2025',
    });
  });

  it('[DR-R4] « Valider » demande la confirmation d’origine, puis enregistre le mois à valider', async () => {
    const { parametres, service } = monter('202501');
    await expect(service.valider({})).rejects.toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Confirmez-vous la validation du dépôt de DRM pour le mois de février 2025 ?',
    });
    expect(parametres.ecritures).toHaveLength(0);
    await expect(service.valider({ confirme: true })).resolves.toMatchObject({ dernierMoisValide: '202502', moisAValider: '202503' });
    expect(parametres.ecritures).toEqual([{ famille: 'Dossier[Options]', clef: 'DRMDEPOTAAAAMM', valeur: '202502' }]);
  });

  it('[DR-R4] la question de « Valider » est rendue après les contrôles, sans rien écrire', async () => {
    const { parametres, service } = monter('202501');
    await expect(service.questionValidation({})).resolves.toEqual({
      moisAValider: '202502',
      question: 'Confirmez-vous la validation du dépôt de DRM pour le mois de février 2025 ?',
    });
    expect(parametres.ecritures).toHaveLength(0);
  });

  it('[DR-R3] la question de « Valider » n’est pas posée pour un mois postérieur au mois du jour', async () => {
    const { parametres, service } = monter('202503');
    await expect(service.questionValidation({})).rejects.toThrow(
      new BusinessError('invalid', 'Mois de régie actuel mars 2025\nValidation dépôt DRM pour le mois de avril 2025 non autorisé !'),
    );
    expect(parametres.ecritures).toHaveLength(0);
  });

  it('[DR-R1] première clôture : la question n’est pas posée pour un mois choisi hors 1..12', async () => {
    const { service } = monter('');
    await expect(service.questionValidation({ moisAValider: '202413' })).rejects.toThrow(new BusinessError('invalid', 'Mois invalide'));
  });

  it('[DR-R3] « Valider » refuse un mois postérieur au mois du jour', async () => {
    const { parametres, service } = monter('202503');
    await expect(service.valider({ confirme: true })).rejects.toThrow(
      new BusinessError('invalid', 'Mois de régie actuel mars 2025\nValidation dépôt DRM pour le mois de avril 2025 non autorisé !'),
    );
    expect(parametres.ecritures).toHaveLength(0);
  });

  it('[DR-R1] première clôture : un mois choisi au calendrier hors 1..12 est refusé « Mois invalide »', async () => {
    const { service } = monter('');
    await expect(service.valider({ moisAValider: '202413', confirme: true })).rejects.toThrow(new BusinessError('invalid', 'Mois invalide'));
  });

  it('[DR-R2] première clôture : une année choisie hors 1980..2100 est refusée « Mois invalide »', async () => {
    const { service } = monter('');
    await expect(service.valider({ moisAValider: '197912', confirme: true })).rejects.toThrow(new BusinessError('invalid', 'Mois invalide'));
  });

  it('première clôture : le mois choisi au calendrier est validé ; hors première clôture, il est ignoré', async () => {
    const premiere = monter('');
    await expect(premiere.service.valider({ moisAValider: '202412', confirme: true })).resolves.toMatchObject({ dernierMoisValide: '202412' });
    const suivante = monter('202501');
    await suivante.service.valider({ moisAValider: '202412', confirme: true });
    expect(suivante.parametres.ecritures[0]?.valeur).toBe('202502');
  });

  it('[DR-R5] [COM-R6] « Dévalider » demande le mot de passe, puis refuse un niveau non accordé', async () => {
    const { parametres, service } = monter('202502');
    await expect(service.devalider({ confirme: true })).rejects.toMatchObject({ category: 'conflict', code: 'autorisation_requise', message: 'Mot de passe :' });
    await expect(service.devalider({ motDePasse: 'inconnu', confirme: true })).rejects.toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-4', confirme: true })).rejects.toThrow('Accès protégé niveau 3 refusé.');
    expect(parametres.ecritures).toHaveLength(0);
  });

  it('[DR-R8] « Dévalider » demande la confirmation d’origine, puis recule le dernier mois validé d’un mois', async () => {
    const { parametres, service } = monter('202502');
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-3' })).rejects.toMatchObject({
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Confirmez-vous la dévalidation du dépôt de DRM du mois de février 2025 ?',
    });
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-3', confirme: true })).resolves.toMatchObject({ dernierMoisValide: '202501' });
    expect(parametres.ecritures).toEqual([{ famille: 'Dossier[Options]', clef: 'DRMDEPOTAAAAMM', valeur: '202501' }]);
  });

  it('[DR-R7] « Dévalider » refuse un dernier mois validé dont l’année est hors 1980..2100', async () => {
    const { service } = monter('197912');
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-3', confirme: true })).rejects.toThrow(new BusinessError('invalid', 'Mois invalide'));
  });

  it('[DR-R6] « Dévalider » : le contrôle du mois validé (1..12) est appliqué avant la confirmation', async () => {
    // Le mois relu passe par une date (Renvoi_DernierMoisValide) : il est toujours entre 1 et 12 ; seule la règle pure
    // le refuse (depot-drm.spec.ts) ; ici, un mois valide passe le contrôle et atteint la confirmation.
    const { service } = monter('202512');
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-3' })).rejects.toMatchObject({ code: CODE_CONFIRMATION_REQUISE });
  });

  it('« Dévalider » sans dépôt validé (première clôture) ne modifie rien', async () => {
    const { parametres, service } = monter('');
    await expect(service.devalider({ motDePasse: 'mot-de-passe-niveau-3', confirme: true })).resolves.toMatchObject({ premiereCloture: true });
    expect(parametres.ecritures).toHaveLength(0);
  });
});
