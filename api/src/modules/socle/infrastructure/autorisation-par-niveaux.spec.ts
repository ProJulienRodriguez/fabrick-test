import { EmpreinteMotDePasseDoublure } from '../../../core/securite/empreinte-mot-de-passe';
import { FixedClock } from '../../../core/time/clock';
import { AutorisationParNiveaux } from './autorisation-par-niveaux';

const empreintes = new EmpreinteMotDePasseDoublure();
const horloge = new FixedClock(new Date(2025, 9, 6));

describe('AutorisationParNiveaux (hypothèse du référent sur [COM-R6])', () => {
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

  it('[COM-R6] mots de passe temporaires : actifs seulement par le réglage', async () => {
    const actifs = new AutorisationParNiveaux({ empreintesNiveaux: [], motsDePasseTemporaires: true }, empreintes, horloge);
    const inactifs = new AutorisationParNiveaux({ empreintesNiveaux: [], motsDePasseTemporaires: false }, empreintes, horloge);
    expect(await actifs.niveauAccorde('797')).toBe(3);
    expect(await actifs.niveauAccorde('6065')).toBe(2);
    expect(await inactifs.niveauAccorde('797')).toBe(0);
  });
});
