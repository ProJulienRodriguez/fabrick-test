import { Injectable } from '@nestjs/common';
import { SessionsPort } from '../../../core/securite/sessions';
import { ParametresDeSessionPort } from './ports/parametres-de-session.port';

/** Réponse de GET /api/parametres : `valeur` vaut null quand le paramètre n'a pas de valeur. */
export interface ParametreLu {
  famille: string;
  clef: string;
  valeur: string | null;
}

/**
 * Lecture d'un paramètre résolue côté serveur selon la session (demande du lot L0 pour la page Entrée,
 * confiée au lot Connexion). Le lot Connexion fournit l'utilisateur de la session ; la valeur vient du
 * port « paramètres » du socle (DEC-13). Aucune règle d'origine propre : sans session, la lecture se fait
 * sans utilisateur (pas de refus inventé).
 */
@Injectable()
export class ParametreDeSessionService {
  constructor(
    private readonly sessions: SessionsPort,
    private readonly parametres: ParametresDeSessionPort,
  ) {}

  /** Identifiant de la session du jeton, ou undefined (pas de jeton, jeton inconnu ou fermé). */
  async loginDeLaSession(jeton: string | undefined): Promise<string | undefined> {
    if (!jeton) return undefined;
    return (await this.sessions.lire(jeton))?.login;
  }

  async lire(jeton: string | undefined, famille: string, clef: string): Promise<ParametreLu> {
    const login = await this.loginDeLaSession(jeton);
    const valeur = await this.parametres.lire(famille, clef, login);
    return { famille, clef, valeur: valeur ?? null };
  }
}
