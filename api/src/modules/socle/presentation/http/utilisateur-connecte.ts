import { lireCookie } from '../../../../core/securite/cookie-de-session';
import type { SessionsPort } from '../../../../core/securite/sessions';

/** Identifiant de l'utilisateur de la session (cookie), ou undefined sans session ouverte. */
export async function loginConnecte(sessions: SessionsPort, enteteCookie: string | undefined): Promise<string | undefined> {
  const jeton = lireCookie(enteteCookie);
  if (!jeton) return undefined;
  return (await sessions.lire(jeton))?.login;
}
