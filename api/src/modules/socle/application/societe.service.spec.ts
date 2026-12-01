import { InMemorySocieteRepository } from '../infrastructure/persistence/societe.repository';
import { InMemoryPaysRepository } from '../infrastructure/persistence/pays.repository';
import { PaysService } from './pays.service';
import { SocieteService } from './societe.service';

describe('SocieteService (écran principal : société en cours)', () => {
  it('liste les sociétés enregistrées', async () => {
    const depot = new InMemorySocieteRepository();
    await depot.create({ IdSocieteSoc: 100, Nom: 'Distillerie de démonstration', CampagneEnCours: 2025 });
    expect(await new SocieteService(depot).list()).toEqual([expect.objectContaining({ IdSocieteSoc: 100, CampagneEnCours: 2025 })]);
  });

  it('enregistre une modification valide', async () => {
    const depot = new InMemorySocieteRepository();
    await depot.create({ IdSocieteSoc: 100, Nom: 'Distillerie de démonstration' });
    await new SocieteService(depot).update('100', { Ville: 'Ville fictive' });
    expect((await depot.findOne('100'))?.Ville).toBe('Ville fictive');
  });
});

describe('PaysService', () => {
  it('liste les pays enregistrés', async () => {
    const depot = new InMemoryPaysRepository();
    await depot.create({ IDPAYS: 100, Code: 'BE', Libelle: 'Belgique', CodeISO: 'BE' });
    expect((await new PaysService(depot).list()).map((p) => p.Libelle)).toEqual(['Belgique']);
  });
});
