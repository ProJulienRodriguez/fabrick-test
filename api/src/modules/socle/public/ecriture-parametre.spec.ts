import { ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { ecrireParametre } from './ecriture-parametre';

const booleen = { titre: 'Actif', typeDeValeur: 'B', nombreDecimale: 0, borneMin: '', borneMax: '' };

describe('écriture d’un paramètre par le port « paramètres » du socle', () => {
  it('[COM-R131] contrôle avant toute écriture : une valeur refusée n’est pas enregistrée', async () => {
    const parametres = new ParametresEnMemoire([], [], [['FAM', 'CLE', booleen]]);
    await expect(ecrireParametre(parametres, 'FAM', 'CLE', '2')).rejects.toThrow('Le paramètre Actif doit être un booléen (0,1)');
    expect(parametres.ecritures).toEqual([]);
    expect(await parametres.lire('FAM', 'CLE')).toBeUndefined();
  });

  it('[COM-R130] refuse un paramètre non défini sans rien enregistrer', async () => {
    const parametres = new ParametresEnMemoire();
    await expect(ecrireParametre(parametres, 'FAM', 'CLE', '1')).rejects.toMatchObject({ category: 'invalid' });
    expect(parametres.ecritures).toEqual([]);
  });

  it('enregistre une valeur acceptée, avec l’identifiant de session', async () => {
    const parametres = new ParametresEnMemoire([], [], [['FAM', 'CLE', booleen]]);
    await ecrireParametre(parametres, 'FAM', 'CLE', '1', 'essai');
    expect(parametres.ecritures).toEqual([{ famille: 'FAM', clef: 'CLE', valeur: '1', login: 'essai' }]);
    expect(await parametres.lire('FAM', 'CLE')).toBe('1');
  });
});
