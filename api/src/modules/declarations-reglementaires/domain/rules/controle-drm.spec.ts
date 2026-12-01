import { BusinessError } from '../../../../core/errors/business-error';
import {
  controleAnneeMoisDrm,
  controleDrmDejaDeposee,
  controlerDrm,
  controleRecetteDouaneDuSite,
  controleSiteDrmSaisi,
  drmDeposee,
  messageDrmDejaDeposee,
  verifierDrmGenerable,
} from './controle-drm';

describe('Controle_DRM (édition de la DRM)', () => {
  it('[COM-R273] un mois de DRM qui ne fait pas 6 caractères allume le feu rouge « Année mois de DRM non saisi »', () => {
    expect(controleAnneeMoisDrm('')).toEqual({ cle: 'AAAAMM_DRM', niveau: 2, message: 'Année mois de DRM non saisi' });
    expect(controleAnneeMoisDrm(undefined)?.message).toBe('Année mois de DRM non saisi');
    expect(controleAnneeMoisDrm('20253')?.niveau).toBe(2);
    expect(controleAnneeMoisDrm('2025033')?.niveau).toBe(2);
    expect(controleAnneeMoisDrm('202503')).toBeUndefined();
  });

  it('[COM-R274] un site à 0 allume le feu rouge « Site de distillerie non saisi »', () => {
    expect(controleSiteDrmSaisi(0)).toEqual({ cle: 'SITES_DISTILLERIES_DRM', niveau: 2, message: 'Site de distillerie non saisi' });
    expect(controleSiteDrmSaisi(undefined)?.message).toBe('Site de distillerie non saisi');
    expect(controleSiteDrmSaisi('0')?.niveau).toBe(2);
    expect(controleSiteDrmSaisi(100)).toBeUndefined();
  });

  it('[COM-R275] un site saisi sans recette douane allume le feu rouge « Site de distillerie sans recette douane »', () => {
    expect(controleRecetteDouaneDuSite(100, 0)).toEqual({
      cle: 'VITI_RECETTES_DOUANES_DRM',
      niveau: 2,
      message: 'Site de distillerie sans recette douane',
    });
    expect(controleRecetteDouaneDuSite(100, undefined)?.niveau).toBe(2);
    expect(controleRecetteDouaneDuSite(100, 7)).toBeUndefined();
    // Site non saisi : seule [COM-R274] s'applique (branche « sinon » de l'origine).
    expect(controleRecetteDouaneDuSite(0, 0)).toBeUndefined();
  });

  it('[COM-R276] une DRM déposée allume le feu orange « D.R.M de Mars 2025 déjà déposée » (mois en lettres, majuscule initiale)', () => {
    expect(controleDrmDejaDeposee('202503', true)).toEqual({ cle: 'VALIDATIONDEPOT_DRM', niveau: 1, message: 'D.R.M de Mars 2025 déjà déposée' });
    expect(messageDrmDejaDeposee('202508')).toBe('D.R.M de Août 2025 déjà déposée');
    expect(controleDrmDejaDeposee('202503', false)).toBeUndefined();
  });

  it('[COM-R276] le feu orange ne bloque pas la génération ; un feu rouge la refuse avec son message', () => {
    const orange = controlerDrm({ aaaamm: '202503', idSite: 100, idRecetteDouaneDuSite: 7, drmDeposee: true });
    expect(orange).toHaveLength(1);
    expect(() => verifierDrmGenerable(orange)).not.toThrow();
    const rouges = controlerDrm({ aaaamm: '', idSite: 0, idRecetteDouaneDuSite: undefined, drmDeposee: false });
    expect(rouges.map((element) => element.cle)).toEqual(['AAAAMM_DRM', 'SITES_DISTILLERIES_DRM']);
    expect(() => verifierDrmGenerable(rouges)).toThrow(new BusinessError('invalid', 'Année mois de DRM non saisi'));
  });

  it('DRM déposée (déduction de Controle_DepotDRM) : dernier mois de dépôt non vide et supérieur ou égal au mois', () => {
    expect(drmDeposee('202503', '202503')).toBe(true);
    expect(drmDeposee('202504', '202503')).toBe(true);
    expect(drmDeposee('202502', '202503')).toBe(false);
    expect(drmDeposee('', '202503')).toBe(false);
    expect(drmDeposee(undefined, '202503')).toBe(false);
  });
});
