import { VerrouEnMemoire } from '../../../core/persistence/verrou';
import { QUESTION_ZONE_VITICOLE } from '../domain/rules/zone-viticole';
import { InMemoryApportsRepository } from '../infrastructure/persistence/apports.repository';
import { VerrouEnregistrementEnMemoire } from '../infrastructure/verrou-enregistrement';
import { ZoneViticoleService } from './zone-viticole.service';

async function monter() {
  const apports = new InMemoryApportsRepository();
  const verrou = new VerrouEnMemoire();
  await apports.create({ IDAPPORTS: 100, IDZONE_VITICOLE: 1 });
  await apports.create({ IDAPPORTS: 101, IDZONE_VITICOLE: 1 });
  return { apports, verrou, service: new ZoneViticoleService(apports, new VerrouEnregistrementEnMemoire(verrou)) };
}

describe('ZoneViticoleService (Mise à jour de la zone viticole sur les apports › Valider)', () => {
  it('zone viticole non sélectionnée : refus avec le message d’origine, rien n’est modifié', async () => {
    const { service, apports } = await monter();
    await expect(service.modifier({ ids: [100], IDZONE_VITICOLE: 0, confirme: true })).rejects.toMatchObject({
      category: 'invalid',
      message: ' Il faut sélectionner une zone viticole',
    });
    expect(await apports.findOne('100')).toMatchObject({ IDZONE_VITICOLE: 1 });
  });

  it('[APP-R7] sans confirmation : question d’origine, rien n’est modifié', async () => {
    const { service, apports } = await monter();
    await expect(service.modifier({ ids: [100], IDZONE_VITICOLE: 2 })).rejects.toMatchObject({ code: 'confirmation_requise', message: QUESTION_ZONE_VITICOLE });
    expect(await apports.findOne('100')).toMatchObject({ IDZONE_VITICOLE: 1 });
  });

  it('[APP-R7] confirmé : la zone viticole des apports sélectionnés est modifiée', async () => {
    const { service, apports } = await monter();
    await expect(service.modifier({ ids: [100, 101], IDZONE_VITICOLE: 2, confirme: true })).resolves.toEqual({ traites: 2, messages: [] });
    expect(await apports.findOne('101')).toMatchObject({ IDZONE_VITICOLE: 2 });
  });

  it('apport bloqué par un autre poste : sauté sans message, comme à l’origine', async () => {
    const { service, apports, verrou } = await monter();
    await verrou.prendre('APPORTS:100');
    await expect(service.modifier({ ids: [100, 101], IDZONE_VITICOLE: 2, confirme: true })).resolves.toEqual({ traites: 1, messages: [] });
    expect(await apports.findOne('100')).toMatchObject({ IDZONE_VITICOLE: 1 });
  });
});
