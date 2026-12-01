/*
 * Cookie de session (décision « Question EQ-BACK ») : jeton opaque, HttpOnly, Secure,
 * SameSite=Strict, sur tout le chemin. Supposition non vérifiée : interface et API sur la même
 * origine (sinon revoir SameSite).
 */
export const NOM_COOKIE_SESSION = 'session';

const ATTRIBUTS = 'Path=/; HttpOnly; Secure; SameSite=Strict';

/** En-tête Set-Cookie qui pose le jeton de session. */
export function cookieDeSession(jeton: string): string {
  return `${NOM_COOKIE_SESSION}=${encodeURIComponent(jeton)}; ${ATTRIBUTS}`;
}

/** En-tête Set-Cookie qui efface le cookie de session (fermeture). */
export function cookieDeSessionEfface(): string {
  return `${NOM_COOKIE_SESSION}=; ${ATTRIBUTS}; Max-Age=0`;
}

/** Valeur d'un cookie dans l'en-tête Cookie de la requête, ou undefined. */
export function lireCookie(entete: string | undefined, nom: string = NOM_COOKIE_SESSION): string | undefined {
  for (const morceau of (entete ?? '').split(';')) {
    const egal = morceau.indexOf('=');
    if (egal > 0 && morceau.slice(0, egal).trim() === nom) {
      try {
        return decodeURIComponent(morceau.slice(egal + 1).trim());
      } catch {
        return undefined;
      }
    }
  }
  return undefined;
}
