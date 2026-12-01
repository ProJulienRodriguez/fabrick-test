import { InMemoryJournalDeBordRepository } from '../infrastructure/persistence/journal-de-bord.repository';
import { MESSAGE_ACTION_OBLIGATOIRE } from '../domain/rules/journal-de-bord';
import { JournalDeBordService } from './journal-de-bord.service';

function preparer() {
  const depot = new InMemoryJournalDeBordRepository();
  return { depot, service: new JournalDeBordService(depot) };
}

describe('JournalDeBordService (ligne de journal de bord)', () => {
  it('la liste renvoie les lignes enregistrées', async () => {
    const { depot, service } = preparer();
    await depot.create({ IDJOURNAL_DE_BORD: 100, Libelle_Action: 'Connexion', Utilisateur: 'jdupont' });
    expect(await service.list()).toEqual([expect.objectContaining({ IDJOURNAL_DE_BORD: 100, Libelle_Action: 'Connexion' })]);
  });

  it('[PAR-R7] refuse la création d’une ligne sans action, sans rien enregistrer', async () => {
    const { depot, service } = preparer();
    await expect(service.create({ Libelle_Action: '', Commentaire: 'Essai' })).rejects.toMatchObject({
      category: 'invalid',
      message: MESSAGE_ACTION_OBLIGATOIRE,
    });
    expect(await depot.findAll()).toHaveLength(0);
  });

  it('[PAR-R7] enregistre une ligne avec son action, et accepte de vider l’action en modification', async () => {
    const { service } = preparer();
    const creee = await service.create({ Libelle_Action: 'Message', Etape: 'S' });
    const id = String(creee.IDJOURNAL_DE_BORD);
    expect(await service.get(id)).toMatchObject({ Libelle_Action: 'Message' });
    await expect(service.update(id, { Libelle_Action: '' })).resolves.toMatchObject({ Libelle_Action: '' });
  });
});
