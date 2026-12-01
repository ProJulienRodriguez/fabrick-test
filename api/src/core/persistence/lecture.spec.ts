import { BusinessError } from '../errors/business-error';
import { comparer, lireLecture, paginer, TAILLE_PAR_DEFAUT } from './lecture';
import { InMemoryRepository } from './repository';

interface Ligne {
  ID: number;
  Libelle: string | null;
  IDPays: number | null;
}

const LIGNES: Ligne[] = [
  { ID: 1, Libelle: 'Brut', IDPays: 1 },
  { ID: 2, Libelle: 'abricot', IDPays: null },
  { ID: 3, Libelle: null, IDPays: 2 },
  { ID: 4, Libelle: 'Cognac', IDPays: 1 },
];

describe('lireLecture', () => {
  const proprietes = ['ID', 'Libelle', 'IDPays'];

  it('donne la première page de taille par défaut sans paramètre', () => {
    expect(lireLecture({}, proprietes)).toEqual({ page: 1, taille: TAILLE_PAR_DEFAUT, filtres: {}, tri: undefined });
  });

  it('lit page, taille, tri, sens et filtres', () => {
    expect(lireLecture({ page: '2', taille: '20', tri: 'Libelle', sens: 'desc', IDPays: '1' }, proprietes)).toEqual({
      page: 2,
      taille: 20,
      filtres: { IDPays: '1' },
      tri: { propriete: 'Libelle', sens: 'desc' },
    });
  });

  it.each([
    [{ Inconnue: 'x' }],
    [{ tri: 'Inconnue' }],
    [{ page: '0' }],
    [{ taille: '501' }],
    [{ sens: 'haut' }],
    [{ Libelle: ['a', 'b'] }],
  ])('refuse en saisie invalide %p', (requete) => {
    expect(() => lireLecture(requete, proprietes)).toThrow(BusinessError);
  });
});

describe('paginer', () => {
  it('filtre, trie (vides en dernier) et découpe sans modifier les lignes', () => {
    const copie = [...LIGNES];
    const page = paginer(LIGNES, { page: 1, taille: 2, filtres: {}, tri: { propriete: 'Libelle', sens: 'asc' } });
    expect(page.elements.map((l) => l.ID)).toEqual([2, 1]);
    expect(page.total).toBe(4);
    expect(paginer(LIGNES, { page: 2, taille: 2, filtres: {}, tri: { propriete: 'Libelle', sens: 'asc' } }).elements.map((l) => l.ID)).toEqual([4, 3]);
    expect(LIGNES).toEqual(copie);
  });

  it('filtre par égalité, la valeur « aucun » d’une liaison cherchant les vides', () => {
    expect(paginer(LIGNES, { page: 1, taille: 10, filtres: { IDPays: '1' } }).elements.map((l) => l.ID)).toEqual([1, 4]);
    expect(paginer(LIGNES, { page: 1, taille: 10, filtres: { IDPays: '0' } }, new Set(['IDPays'])).elements.map((l) => l.ID)).toEqual([2]);
    expect(paginer(LIGNES, { page: 1, taille: 10, filtres: { IDPays: null } }).total).toBe(1);
  });

  it('compare les nombres par valeur', () => {
    expect([10, 9, 100].sort(comparer)).toEqual([9, 10, 100]);
  });
});

describe('InMemoryRepository', () => {
  it('écrit null pour une liaison « aucun » et relit la valeur telle quelle', async () => {
    const depot = new InMemoryRepository<Ligne>('ID', { liaisons: ['IDPays'] });
    const creee = await depot.create({ Libelle: 'A', IDPays: 0 });
    expect(creee.IDPays).toBeNull();
    expect((await depot.findOne(String(creee.ID)))?.IDPays).toBeNull();
    expect((await depot.update(String(creee.ID), { IDPays: 5 }))?.IDPays).toBe(5);
    const page = await depot.findPage({ page: 1, taille: 10, filtres: { IDPays: '5' } });
    expect(page.total).toBe(1);
  });
});
