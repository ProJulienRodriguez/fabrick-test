import { BusinessError } from '../../../core/errors/business-error';
import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { MESSAGE_CHAMPS_OBLIGATOIRES, MESSAGE_TYPE_APPORT_NON_PARAMETRE } from '../domain/rules/fiche-etat-fragrimer';
import { InMemoryEtatFragrimerEnteteRepository } from '../infrastructure/persistence/etat-fragrimer-entete.repository';
import { ReferentielsLusEnMemoire } from '../infrastructure/persistence/referentiels-lus.adapter';
import { EtatFragrimerEnteteService } from './etat-fragrimer-entete.service';

/** Type d'apport FranceAgriMer paramétré (valeur fictive de test) ; seul le type d'apport 100 existe. */
function monter(typeApport = '100') {
  const repository = new InMemoryEtatFragrimerEnteteRepository();
  const service = new EtatFragrimerEnteteService(
    repository,
    new ParametresEnMemoire([['Apports[ApurementSV8]', 'TypeApport', typeApport]]),
    new ReferentielsLusEnMemoire([], [100]),
  );
  return { repository, service };
}

const ANNEXE = {
  TypeEtat: 'ENM',
  LIBELLE: 'Annexe marcs essai',
  DateEtat: '2025-03-01',
  IDAPPORT_TYPE: 100,
  IDSITES_DISTILLERIES_Apport: 100,
  ModeCalcul: 1,
  Campagne: 2025,
};

describe('EtatFragrimerEnteteService (états FranceAgriMer)', () => {
  it('la liste renvoie les états enregistrés', async () => {
    const { repository, service } = monter();
    await repository.create(ANNEXE);
    await expect(service.list()).resolves.toEqual([expect.objectContaining({ LIBELLE: 'Annexe marcs essai' })]);
  });

  it('une fiche complète est enregistrée (Nouveau, OK F5)', async () => {
    const { repository, service } = monter();
    const cree = await service.creer(ANNEXE);
    expect(await repository.findOne(String(cree.IDETAT_FRAGRIMER_ENTETE))).toMatchObject({ LIBELLE: 'Annexe marcs essai' });
  });

  it('Ouvre_Fiche : création refusée si le type d’apport FranceAgriMer n’est pas paramétré ou est introuvable', async () => {
    await expect(monter('0').service.creer(ANNEXE)).rejects.toThrow(new BusinessError('invalid', MESSAGE_TYPE_APPORT_NON_PARAMETRE));
    await expect(monter('').service.creer(ANNEXE)).rejects.toThrow(MESSAGE_TYPE_APPORT_NON_PARAMETRE);
    await expect(monter('999').service.creer(ANNEXE)).rejects.toThrow(MESSAGE_TYPE_APPORT_NON_PARAMETRE);
  });

  it('Controle_Fiche_Local : création refusée sans libellé (champ obligatoire)', async () => {
    const { repository, service } = monter();
    await expect(service.creer({ ...ANNEXE, LIBELLE: '' })).rejects.toThrow(new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES));
    expect(await repository.findAll()).toHaveLength(0);
  });

  it('Controle_Fiche_Local : modification refusée si elle vide un champ obligatoire ; sinon enregistrée', async () => {
    const { repository, service } = monter();
    const ligne = await repository.create(ANNEXE);
    const id = String(ligne.IDETAT_FRAGRIMER_ENTETE);
    await expect(service.modifier(id, { ModeCalcul: 0 })).rejects.toThrow(MESSAGE_CHAMPS_OBLIGATOIRES);
    await expect(service.modifier(id, { OBSERVATIONS: 'Observation essai' })).resolves.toMatchObject({ OBSERVATIONS: 'Observation essai', ModeCalcul: 1 });
  });

  it('modification d’un état inconnu : introuvable', async () => {
    await expect(monter().service.modifier('999', { LIBELLE: 'x' })).rejects.toMatchObject({ category: 'not_found' });
  });

  it('les écritures génériques d’openapi.json restent sans règle (le cas d’usage porte les contrôles)', async () => {
    const { service } = monter('0');
    const cree = await service.create({ LIBELLE: '' });
    await expect(service.update(String(cree.IDETAT_FRAGRIMER_ENTETE), { ModeCalcul: 0 })).resolves.toMatchObject({ ModeCalcul: 0 });
  });
});
