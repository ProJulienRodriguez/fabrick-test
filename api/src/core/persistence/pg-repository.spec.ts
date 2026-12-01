import { BusinessError } from '../errors/business-error';
import { database } from './database';
import { PgRepository } from './pg-repository';
import { MESSAGES_REFUS_BASE } from './refus-base';

jest.mock('./database', () => ({ database: jest.fn() }));

interface Ligne {
  ID?: number;
  Libelle?: string;
  IDPays?: number | null;
}

const requete = jest.fn();
(database as jest.Mock).mockReturnValue({ query: requete });

function depot(): PgRepository<Ligne> {
  return new PgRepository<Ligne>({
    table: 'ESSAI',
    columns: { ID: 'ID', Libelle: 'Libellé', IDPays: 'IDPAYS' },
    key: { property: 'ID', generated: true },
    liaisons: ['IDPays'],
  });
}

beforeEach(() => requete.mockReset());

describe('PgRepository', () => {
  it('écrit NULL pour une liaison « aucun » (0)', async () => {
    requete.mockResolvedValue({ rows: [{ ID: 1, Libelle: 'A', IDPays: null }] });
    await depot().create({ Libelle: 'A', IDPays: 0 });
    expect(requete).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO "ESSAI" ("Libellé", "IDPAYS")'), ['A', null]);
  });

  it('traduit un refus de la base en erreur de saisie sans détail technique', async () => {
    requete.mockRejectedValue(Object.assign(new Error('duplicate key value violates unique constraint "uq"'), { code: '23505' }));
    const erreur = await depot().create({ Libelle: 'A' }).catch((e: unknown) => e);
    expect(erreur).toBeInstanceOf(BusinessError);
    expect((erreur as BusinessError).message).toBe(MESSAGES_REFUS_BASE.doublon);
  });

  it('signale un élément encore utilisé à la suppression', async () => {
    requete.mockRejectedValue(Object.assign(new Error('violates foreign key'), { code: '23503' }));
    await expect(depot().remove('1')).rejects.toThrow(MESSAGES_REFUS_BASE.lienUtilise);
  });

  it('lit une page filtrée et triée par la base, avec ordre stable', async () => {
    requete.mockResolvedValueOnce({ rows: [{ total: 3 }] }).mockResolvedValueOnce({ rows: [{ ID: 2, Libelle: 'B' }] });
    const page = await depot().findPage({ page: 2, taille: 1, filtres: { Libelle: 'B', IDPays: '0' }, tri: { propriete: 'Libelle', sens: 'desc' } });
    expect(requete).toHaveBeenNthCalledWith(1, 'SELECT COUNT(*) AS "total" FROM "ESSAI" WHERE "Libellé" = $1 AND "IDPAYS" IS NULL', ['B']);
    expect(requete).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('WHERE "Libellé" = $1 AND "IDPAYS" IS NULL ORDER BY "Libellé" DESC, "ID" LIMIT $2 OFFSET $3'),
      ['B', 1, 1],
    );
    expect(page).toEqual({ elements: [{ ID: 2, Libelle: 'B' }], total: 3, page: 2, taille: 1 });
  });

  it('refuse un critère qui n’est pas une propriété de la ressource', async () => {
    await expect(depot().findPage({ page: 1, taille: 10, filtres: { Inconnue: 'x' } })).rejects.toThrow('Critère de lecture inconnu : Inconnue.');
    expect(requete).not.toHaveBeenCalled();
  });
});
