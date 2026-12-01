import { amorcerLignes } from './amorcage';
import { InMemoryRepository } from './repository';

interface Ligne {
  code: string;
  libelle: string;
}

describe('amorçage de recette', () => {
  it('crée les lignes absentes et rend leurs clés', async () => {
    const depot = new InMemoryRepository<Ligne>('code');
    const creees = await amorcerLignes(depot, [{ code: 'A', libelle: 'un' }, { code: 'B', libelle: 'deux' }], (l) => l.code);
    expect(creees).toEqual(['A', 'B']);
    expect(await depot.findOne('B')).toEqual({ code: 'B', libelle: 'deux' });
  });

  it('ne modifie jamais une ligne existante ni un doublon de la liste', async () => {
    const depot = new InMemoryRepository<Ligne>('code');
    await depot.create({ code: 'A', libelle: 'existant' });
    const creees = await amorcerLignes(depot, [{ code: 'A', libelle: 'autre' }, { code: 'C', libelle: 'trois' }, { code: 'C', libelle: 'bis' }], (l) => l.code);
    expect(creees).toEqual(['C']);
    expect(await depot.findOne('A')).toEqual({ code: 'A', libelle: 'existant' });
    expect(await depot.findOne('C')).toEqual({ code: 'C', libelle: 'trois' });
  });

  it('ne fait rien sans ligne', async () => {
    const depot = new InMemoryRepository<Ligne>('code');
    expect(await amorcerLignes(depot, [], (l) => l.code)).toEqual([]);
    expect(await depot.findAll()).toEqual([]);
  });
});
