import { FixedClock } from '../time/clock';
import { AutorisationEnMemoire, AutorisationParNiveaux, motsDePasseTemporaires, niveauParMotDePasseTemporaire } from './autorisation';
import { EmpreinteMotDePasseDoublure } from './empreinte-mot-de-passe';

const empreintes = new EmpreinteMotDePasseDoublure();
const le6octobre2025 = new Date(2025, 9, 6);
const horloge = new FixedClock(le6octobre2025);

describe('port « autorisation » du cœur (hypothèse du référent sur [COM-R6])', () => {
  it('[COM-R6] mots de passe temporaires : entier(JJMMAAAA / MMJJ) et entier(JJMMAAAA / 7654)', () => {
    // 06102025 / 1006 = 6065,63… ; 06102025 / 7654 = 797,24…
    expect(motsDePasseTemporaires(le6octobre2025)).toEqual({ niveau2: '6065', niveau3: '797' });
    expect(niveauParMotDePasseTemporaire('6065', le6octobre2025)).toBe(2);
    expect(niveauParMotDePasseTemporaire('797', le6octobre2025)).toBe(3);
    expect(niveauParMotDePasseTemporaire('06065', le6octobre2025)).toBe(0);
  });

  it('[COM-R6] accorde le niveau donné par la position de la première empreinte correspondante', async () => {
    const autorisation = new AutorisationParNiveaux(
      { empreintesNiveaux: ['$doublure$niveau-un', '$doublure$niveau-deux', '$doublure$niveau-un'], motsDePasseTemporaires: false },
      empreintes,
      horloge,
    );
    expect(await autorisation.niveauAccorde('niveau-un')).toBe(1);
    expect(await autorisation.niveauAccorde('niveau-deux')).toBe(2);
    expect(await autorisation.niveauAccorde('autre')).toBe(0);
  });

  it('[COM-R6] mots de passe temporaires : actifs seulement par le réglage, après la liste', async () => {
    const actifs = new AutorisationParNiveaux({ empreintesNiveaux: ['$doublure$797'], motsDePasseTemporaires: true }, empreintes, horloge);
    const inactifs = new AutorisationParNiveaux({ empreintesNiveaux: [], motsDePasseTemporaires: false }, empreintes, horloge);
    expect(await actifs.niveauAccorde('797')).toBe(1);
    expect(await actifs.niveauAccorde('6065')).toBe(2);
    expect(await inactifs.niveauAccorde('797')).toBe(0);
  });

  it('doublure : niveau fixé par mot de passe, 0 sinon', async () => {
    const doublure = new AutorisationEnMemoire([['essai', 2]]);
    expect(await doublure.niveauAccorde('essai')).toBe(2);
    expect(await doublure.niveauAccorde('autre')).toBe(0);
  });
});
