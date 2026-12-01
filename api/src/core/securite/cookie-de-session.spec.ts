import { cookieDeSession, cookieDeSessionEfface, lireCookie } from './cookie-de-session';

describe('cookie de session', () => {
  it('pose un jeton HttpOnly, Secure, SameSite=Strict', () => {
    expect(cookieDeSession('abc')).toBe('session=abc; Path=/; HttpOnly; Secure; SameSite=Strict');
    expect(cookieDeSessionEfface()).toBe('session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
  });

  it('relit le jeton parmi les cookies de la requête', () => {
    expect(lireCookie('theme=clair; session=abc%2Bd; autre=1')).toBe('abc+d');
    expect(lireCookie('sessionx=1')).toBeUndefined();
    expect(lireCookie(undefined)).toBeUndefined();
    expect(lireCookie('session=%E0')).toBeUndefined();
  });
});
