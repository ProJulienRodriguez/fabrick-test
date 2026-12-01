import { BusinessError } from '../../../core/errors/business-error';
import { IdentifiantsSequentiels } from '../../../core/ids/identifiants';
import { SessionsEnMemoire } from '../../../core/securite/sessions';
import { MESSAGE_PARAMETRES_NON_BRANCHES, ParametresEnMemoire, ParametresNonBranches } from '../../../core/socle/ports-du-socle';
import { FixedClock } from '../../../core/time/clock';
import { ParametresDuSocle, type LectureParametreParUtilisateur } from '../infrastructure/parametres-du-socle';
import { ParametreDeSessionService } from './parametre-de-session.service';
import { ParametresDeSessionPort } from './ports/parametres-de-session.port';

/** Paire (famille, clé) FICTIVE de test : aucune paire réelle n'est connue (sources absentes, DEC-11). */
const FAMILLE = 'FAMILLE_ESSAI';
const CLEF = 'CLEF_ESSAI';

/** Doublure qui retient l'identifiant transmis. */
class ParametresEspion extends ParametresDeSessionPort {
  readonly logins: Array<string | undefined> = [];

  async lire(famille: string, clef: string, login: string | undefined): Promise<string | undefined> {
    this.logins.push(login);
    return `${famille}:${clef}`;
  }
}

function sessions(): SessionsEnMemoire {
  return new SessionsEnMemoire(new IdentifiantsSequentiels(), new FixedClock(new Date(2025, 9, 6)));
}

describe('ParametreDeSessionService › lecture d’un paramètre selon la session (demande du lot L0)', () => {
  it('transmet l’identifiant de la session ouverte', async () => {
    const registre = sessions();
    const espion = new ParametresEspion();
    const { jeton } = await registre.ouvrir('essai.actif');
    const service = new ParametreDeSessionService(registre, espion);
    expect(await service.lire(jeton, FAMILLE, CLEF)).toEqual({ famille: FAMILLE, clef: CLEF, valeur: `${FAMILLE}:${CLEF}` });
    expect(espion.logins).toEqual(['essai.actif']);
  });

  it('sans session (pas de jeton, jeton inconnu ou fermé) : lit sans identifiant, sans refus', async () => {
    const registre = sessions();
    const espion = new ParametresEspion();
    const { jeton } = await registre.ouvrir('essai.actif');
    await registre.fermer(jeton);
    const service = new ParametreDeSessionService(registre, espion);
    await service.lire(undefined, FAMILLE, CLEF);
    await service.lire('inconnu', FAMILLE, CLEF);
    await service.lire(jeton, FAMILLE, CLEF);
    expect(espion.logins).toEqual([undefined, undefined, undefined]);
  });

  it('rend la valeur du port « paramètres » du socle, null quand il n’y en a pas', async () => {
    const service = new ParametreDeSessionService(sessions(), new ParametresDuSocle(new ParametresEnMemoire([[FAMILLE, CLEF, '12']])));
    expect(await service.lire(undefined, FAMILLE, CLEF)).toEqual({ famille: FAMILLE, clef: CLEF, valeur: '12' });
    expect(await service.lire(undefined, FAMILLE, 'AUTRE')).toEqual({ famille: FAMILLE, clef: 'AUTRE', valeur: null });
  });

  it('transmet l’identifiant de la session au port « paramètres » du socle (signature demandée au lead back)', async () => {
    /** Doublure en mémoire du port attendu : valeur par (famille, clé, utilisateur), sinon « TOUS » fictif. */
    class ParametresParUtilisateurEnMemoire implements LectureParametreParUtilisateur {
      async lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
        return login ? `${famille}:${clef}:${login}` : `${famille}:${clef}:sans-utilisateur`;
      }
    }
    const registre = sessions();
    const { jeton } = await registre.ouvrir('essai.actif');
    const service = new ParametreDeSessionService(registre, new ParametresDuSocle(new ParametresParUtilisateurEnMemoire()));
    expect((await service.lire(jeton, FAMILLE, CLEF)).valeur).toBe(`${FAMILLE}:${CLEF}:essai.actif`);
    expect((await service.lire(undefined, FAMILLE, CLEF)).valeur).toBe(`${FAMILLE}:${CLEF}:sans-utilisateur`);
  });

  it('tant que le socle n’a pas branché la lecture des valeurs : 501 du socle', async () => {
    const service = new ParametreDeSessionService(sessions(), new ParametresDuSocle(new ParametresNonBranches()));
    await expect(service.lire(undefined, FAMILLE, CLEF)).rejects.toThrow(new BusinessError('not_implemented', MESSAGE_PARAMETRES_NON_BRANCHES));
  });

  it('loginDeLaSession : identifiant de la session, ou undefined', async () => {
    const registre = sessions();
    const { jeton } = await registre.ouvrir('essai.admin');
    const service = new ParametreDeSessionService(registre, new ParametresEspion());
    expect(await service.loginDeLaSession(jeton)).toBe('essai.admin');
    expect(await service.loginDeLaSession(undefined)).toBeUndefined();
  });
});
