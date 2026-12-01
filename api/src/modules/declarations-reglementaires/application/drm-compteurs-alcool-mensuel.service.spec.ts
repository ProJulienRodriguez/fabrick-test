import { BusinessError } from '../../../core/errors/business-error';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { InMemoryDrmCompteursAlcoolMensuelRepository } from '../infrastructure/persistence/drm-compteurs-alcool-mensuel.repository';
import { ReferentielsLusEnMemoire } from '../infrastructure/persistence/referentiels-lus.adapter';
import { DrmCompteursAlcoolMensuelService } from './drm-compteurs-alcool-mensuel.service';

/** Site 100 avec recette douane 7, site 101 sans recette douane ; dernier dépôt validé : février 2025. */
function monter(depot = '202502') {
  const repository = new InMemoryDrmCompteursAlcoolMensuelRepository();
  const service = new DrmCompteursAlcoolMensuelService(
    repository,
    new ReferentielsLusEnMemoire([
      [100, 7],
      [101, 0],
    ]),
    new ParametresEnMemoire([['Dossier[Options]', 'DRMDEPOTAAAAMM', depot]]),
  );
  return { repository, service };
}

const COMPTEUR = { IDSITES_DISTILLERIES: 100, IDCOMPTEURS_ALCOOL: 100, NUM_COMPTEUR: 'C-01', AAAAMM: '202503', INDEX_VOLUME: 1250.5, INDEX_ALCOOL: 512.25 };

describe('DrmCompteursAlcoolMensuelService (édition de la DRM)', () => {
  it('la liste renvoie les lignes enregistrées', async () => {
    const { repository, service } = monter();
    await repository.create(COMPTEUR);
    await expect(service.list()).resolves.toEqual([expect.objectContaining({ NUM_COMPTEUR: 'C-01', AAAAMM: '202503' })]);
  });

  it('une ligne de compteur valide (mois, site avec recette douane) est enregistrée', async () => {
    const { repository, service } = monter();
    await service.creer(COMPTEUR);
    expect(await repository.findAll()).toHaveLength(1);
  });

  it('[COM-R273] création refusée sans mois de DRM sur 6 caractères : « Année mois de DRM non saisi »', async () => {
    const { repository, service } = monter();
    await expect(service.creer({ ...COMPTEUR, AAAAMM: '2025' })).rejects.toThrow(new BusinessError('invalid', 'Année mois de DRM non saisi'));
    expect(await repository.findAll()).toHaveLength(0);
  });

  it('[COM-R274] création refusée sans site : « Site de distillerie non saisi »', async () => {
    const { service } = monter();
    await expect(service.creer({ ...COMPTEUR, IDSITES_DISTILLERIES: 0 })).rejects.toThrow(new BusinessError('invalid', 'Site de distillerie non saisi'));
  });

  it('[COM-R275] création refusée pour un site sans recette douane : « Site de distillerie sans recette douane »', async () => {
    const { service } = monter();
    await expect(service.creer({ ...COMPTEUR, IDSITES_DISTILLERIES: 101 })).rejects.toThrow(
      new BusinessError('invalid', 'Site de distillerie sans recette douane'),
    );
  });

  it('[COM-R273] la suppression d’une ligne contrôle aussi le mois de la DRM', async () => {
    const { repository, service } = monter();
    const ligne = await repository.create({ ...COMPTEUR, AAAAMM: '20253' });
    await expect(service.supprimer(String(ligne.id))).rejects.toThrow('Année mois de DRM non saisi');
    const valide = await repository.create(COMPTEUR);
    await service.supprimer(String(valide.id));
    expect(await repository.findAll()).toHaveLength(1);
  });

  it('les écritures génériques d’openapi.json restent sans règle (le cas d’usage porte les contrôles)', async () => {
    const { repository, service } = monter();
    const ligne = await service.create({ ...COMPTEUR, AAAAMM: 'Essai' });
    await service.remove(String(ligne.id));
    expect(await repository.findAll()).toHaveLength(0);
  });

  it('[COM-R276] une DRM déjà déposée est signalée en orange, sans bloquer « Editer »', async () => {
    const { service } = monter('202503');
    await expect(service.controler({ AAAAMM: '202503', IDSITES_DISTILLERIES: 100 })).resolves.toEqual({
      elements: [{ cle: 'VALIDATIONDEPOT_DRM', niveau: 1, message: 'D.R.M de Mars 2025 déjà déposée' }],
      generable: true,
    });
  });

  it('[COM-R273] [COM-R274] feux rouges dans l’ordre de l’origine, « Editer » grisé', async () => {
    const { service } = monter();
    await expect(service.controler({ AAAAMM: '', IDSITES_DISTILLERIES: 0 })).resolves.toMatchObject({
      generable: false,
      elements: [{ message: 'Année mois de DRM non saisi' }, { message: 'Site de distillerie non saisi' }],
    });
  });
});
