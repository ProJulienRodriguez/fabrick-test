import type { IdentifiantsPort } from '../ids/identifiants';
import type { ClockPort } from '../time/clock';

/*
 * Sessions conservées côté serveur (décision « Question EQ-BACK ») : le navigateur ne détient
 * qu'un jeton opaque (cookie-de-session.ts). Fournit « utilisateur connecté » ([COM-R313]) et une
 * vraie révocation à la fermeture de session.
 * À reprendre : durée de vie et expiration d'inactivité d'une session, à fixer par la revue
 * données personnelles et sécurité (DEC-23) ; aucune expiration tant qu'elles ne sont pas fixées.
 */
export interface Session {
  jeton: string;
  login: string;
  ouverteLe: Date;
}

export abstract class SessionsPort {
  /** Ouvre une session pour l'identifiant et rend son jeton. */
  abstract ouvrir(login: string): Promise<Session>;
  /** Session du jeton, ou undefined (jeton inconnu ou fermé). */
  abstract lire(jeton: string): Promise<Session | undefined>;
  /** Ferme la session du jeton (sans effet s'il est inconnu). */
  abstract fermer(jeton: string): Promise<void>;
  /** L'identifiant a-t-il au moins une session ouverte ? */
  abstract estConnecte(login: string): Promise<boolean>;
}

/**
 * Sessions en mémoire du processus, partagées par tous les modules (socle.ts). À reprendre : un
 * adaptateur sur la base si l'API tourne en plusieurs instances (les sessions sont perdues au redémarrage).
 */
export class SessionsEnMemoire extends SessionsPort {
  private readonly sessions = new Map<string, Session>();

  constructor(
    private readonly identifiants: IdentifiantsPort,
    private readonly horloge: ClockPort,
  ) {
    super();
  }

  async ouvrir(login: string): Promise<Session> {
    const session = { jeton: this.identifiants.jeton(), login, ouverteLe: this.horloge.now() };
    this.sessions.set(session.jeton, session);
    return { ...session };
  }

  async lire(jeton: string): Promise<Session | undefined> {
    const session = this.sessions.get(jeton);
    return session && { ...session };
  }

  async fermer(jeton: string): Promise<void> {
    this.sessions.delete(jeton);
  }

  async estConnecte(login: string): Promise<boolean> {
    return [...this.sessions.values()].some((session) => session.login === login);
  }
}
