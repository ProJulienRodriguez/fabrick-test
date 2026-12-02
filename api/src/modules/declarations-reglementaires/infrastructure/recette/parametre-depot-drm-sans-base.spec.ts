import { BusinessError } from '../../../../core/errors/business-error';
import { ParametresNonBranches } from '../../../../core/socle/ports-du-socle';
import { ecrireParametre } from '../../../socle/public/ecriture-parametre';
import { CLEF_DEPOT_DRM, FAMILLE_DEPOT_DRM } from '../../domain/rules/depot-drm';
import { DEPOT_DRM_JEU_ESSAI, ParametreDepotDrmSansBase } from './parametre-depot-drm-sans-base';

describe('ParametreDepotDrmSansBase (API sans base)', () => {
  it('lit DRMDEPOTAAAAMM avec la valeur du jeu d’essai du socle (202501)', async () => {
    const parametres = new ParametreDepotDrmSansBase(new ParametresNonBranches());
    expect(await parametres.estDefini(FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM)).toBe(true);
    expect(await parametres.lire(FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM)).toBe(DEPOT_DRM_JEU_ESSAI);
  });

  it('enregistre la valeur écrite après les contrôles du socle, et la relit', async () => {
    const parametres = new ParametreDepotDrmSansBase(new ParametresNonBranches());
    await ecrireParametre(parametres, FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM, '202502');
    expect(await parametres.lire(FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM)).toBe('202502');
  });

  it('laisse tout autre paramètre au port du socle (non branché : 501)', async () => {
    const parametres = new ParametreDepotDrmSansBase(new ParametresNonBranches());
    await expect(parametres.lire('Apports[ApurementSV8]', 'TypeApport')).rejects.toBeInstanceOf(BusinessError);
    expect(await parametres.estDefini('Apports[ApurementSV8]', 'TypeApport')).toBe(false);
  });
});
