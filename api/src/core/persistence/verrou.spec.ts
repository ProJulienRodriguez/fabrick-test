import { database } from './database';
import { ESPACE_DES_VERROUS, nomVerrouEnregistrement, VerrouEnMemoire, VerrouSurBase } from './verrou';

jest.mock('./database', () => ({ database: jest.fn() }));

const requete = jest.fn();
const relacher = jest.fn();
const connecter = jest.fn();
(database as jest.Mock).mockReturnValue({ connect: connecter });

beforeEach(() => {
  requete.mockReset();
  relacher.mockReset();
  connecter.mockReset().mockImplementation(async () => ({ query: requete, release: relacher }));
});

describe('nomVerrouEnregistrement', () => {
  it('nomme le verrou d’un enregistrement <TABLE>:<id>', () => {
    expect(nomVerrouEnregistrement('APPORTS', 100)).toBe('APPORTS:100');
    expect(nomVerrouEnregistrement('CONTRAT', '7')).toBe('CONTRAT:7');
  });
});

describe('VerrouEnMemoire', () => {
  it('refuse un nom déjà tenu, accepte un autre nom, puis rend le nom libéré', async () => {
    const verrou = new VerrouEnMemoire();
    expect(await verrou.prendre('STOCKS_PRODUITS')).toBe(true);
    expect(await verrou.prendre('STOCKS_PRODUITS')).toBe(false);
    expect(await verrou.prendre('AUTRE')).toBe(true);
    await verrou.liberer('STOCKS_PRODUITS');
    expect(verrou.estTenu('STOCKS_PRODUITS')).toBe(false);
    expect(await verrou.prendre('STOCKS_PRODUITS')).toBe(true);
  });
});

describe('VerrouSurBase', () => {
  it('prend un verrou consultatif et garde la connexion jusqu’à la libération', async () => {
    requete.mockResolvedValue({ rows: [{ pris: true }] });
    const verrou = new VerrouSurBase();
    expect(await verrou.prendre('STOCKS_PRODUITS')).toBe(true);
    expect(requete).toHaveBeenCalledWith(expect.stringContaining('pg_try_advisory_lock'), [ESPACE_DES_VERROUS, 'STOCKS_PRODUITS']);
    expect(relacher).not.toHaveBeenCalled();
    await verrou.liberer('STOCKS_PRODUITS');
    expect(requete).toHaveBeenLastCalledWith(expect.stringContaining('pg_advisory_unlock'), [ESPACE_DES_VERROUS, 'STOCKS_PRODUITS']);
    expect(relacher).toHaveBeenCalledWith(undefined);
  });

  it('renvoie faux et rend la connexion si une autre instance tient le verrou', async () => {
    requete.mockResolvedValue({ rows: [{ pris: false }] });
    expect(await new VerrouSurBase().prendre('STOCKS_PRODUITS')).toBe(false);
    expect(relacher).toHaveBeenCalledTimes(1);
  });

  it('refuse sans connexion un nom déjà tenu par ce processus', async () => {
    requete.mockResolvedValue({ rows: [{ pris: true }] });
    const verrou = new VerrouSurBase();
    await verrou.prendre('STOCKS_PRODUITS');
    expect(await verrou.prendre('STOCKS_PRODUITS')).toBe(false);
    expect(connecter).toHaveBeenCalledTimes(1);
  });

  it('écarte la connexion si le déverrouillage échoue (la session fermée rend le verrou)', async () => {
    const coupure = new Error('connexion coupée');
    requete.mockResolvedValueOnce({ rows: [{ pris: true }] }).mockRejectedValueOnce(coupure);
    const verrou = new VerrouSurBase();
    await verrou.prendre('STOCKS_PRODUITS');
    await verrou.liberer('STOCKS_PRODUITS');
    expect(relacher).toHaveBeenCalledWith(coupure);
  });

  it('écarte la connexion et relance l’erreur si la prise échoue', async () => {
    const coupure = new Error('connexion coupée');
    requete.mockRejectedValue(coupure);
    await expect(new VerrouSurBase().prendre('STOCKS_PRODUITS')).rejects.toBe(coupure);
    expect(relacher).toHaveBeenCalledWith(coupure);
  });

  it('ne fait rien à la libération d’un nom non tenu', async () => {
    await new VerrouSurBase().liberer('STOCKS_PRODUITS');
    expect(connecter).not.toHaveBeenCalled();
  });
});
