import { IdentifiantsSequentiels } from '../ids/identifiants';
import { FixedClock } from '../time/clock';
import { SessionsEnMemoire } from './sessions';

describe('SessionsEnMemoire', () => {
  const maintenant = new Date(2025, 9, 6, 9, 30);

  it('ouvre une session datée par l’horloge, la relit puis la ferme', async () => {
    const sessions = new SessionsEnMemoire(new IdentifiantsSequentiels(), new FixedClock(maintenant));
    const session = await sessions.ouvrir('essai');
    expect(session).toEqual({ jeton: 'jeton-1', login: 'essai', ouverteLe: maintenant });
    expect(await sessions.lire('jeton-1')).toEqual(session);
    expect(await sessions.estConnecte('essai')).toBe(true);
    await sessions.fermer('jeton-1');
    expect(await sessions.lire('jeton-1')).toBeUndefined();
    expect(await sessions.estConnecte('essai')).toBe(false);
  });

  it('garde l’utilisateur connecté tant qu’une de ses sessions reste ouverte', async () => {
    const sessions = new SessionsEnMemoire(new IdentifiantsSequentiels(), new FixedClock(maintenant));
    const premiere = await sessions.ouvrir('essai');
    await sessions.ouvrir('essai');
    await sessions.fermer(premiere.jeton);
    expect(await sessions.estConnecte('essai')).toBe(true);
    expect(await sessions.estConnecte('autre')).toBe(false);
    await sessions.fermer('inconnu');
  });
});
