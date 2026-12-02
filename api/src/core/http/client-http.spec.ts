import { adresseSous, ClientHttp, TAILLE_MAX_REPONSE_HTTP, type TransportHttp } from './client-http';

const BASE = 'https://service.exemple/racine';

/** Doublure du transport : retient les appels et rend la réponse donnée. */
function transport(reponse: () => Response | Promise<Response>): { appels: Array<{ url: string; init: RequestInit }>; envoyer: TransportHttp } {
  const appels: Array<{ url: string; init: RequestInit }> = [];
  return {
    appels,
    envoyer: (url, init) => {
      appels.push({ url, init });
      return Promise.resolve(reponse());
    },
  };
}

describe('adresseSous', () => {
  it('compose le chemin sous l’adresse de base et ajoute les paramètres encodés', () => {
    expect(adresseSous(BASE, '/api/liste', { filtre: 'a b&c' })).toBe('https://service.exemple/racine/api/liste?filtre=a+b%26c');
    expect(adresseSous(`${BASE}/`, 'api')).toBe('https://service.exemple/racine/api');
  });

  it('refuse un chemin qui sort de l’adresse de base', () => {
    expect(() => adresseSous(BASE, '../ailleurs')).toThrow('Chemin hors de l’adresse du service.');
    expect(() => adresseSous(BASE, 'https://autre.exemple/x')).toThrow('Chemin hors de l’adresse du service.');
  });
});

describe('ClientHttp', () => {
  it('envoie la méthode, les en-têtes et le corps en JSON, et décode une réponse JSON', async () => {
    const doublure = transport(() => new Response('{"ok":true}', { status: 200, headers: { 'content-type': 'application/json' } }));
    const reponse = await new ClientHttp(BASE, { transport: doublure.envoyer }).envoyer({
      methode: 'POST',
      chemin: 'api/statuts',
      entetes: { Accept: 'application/json' },
      corps: { name: 'valeur' },
    });
    expect(reponse).toEqual({ codeEtat: 200, contenu: { ok: true } });
    expect(doublure.appels[0].url).toBe('https://service.exemple/racine/api/statuts');
    expect(doublure.appels[0].init.method).toBe('POST');
    expect(doublure.appels[0].init.body).toBe('{"name":"valeur"}');
    expect(doublure.appels[0].init.headers).toEqual({ Accept: 'application/json', 'Content-Type': 'application/json' });
  });

  it('rend le code d’état d’un refus avec son contenu, sans lever d’exception', async () => {
    const doublure = transport(() => new Response('{"title":"Refus","status":405}', { status: 405, headers: { 'content-type': 'application/problem+json' } }));
    expect(await new ClientHttp(BASE, { transport: doublure.envoyer }).envoyer({ methode: 'GET', chemin: 'x' })).toEqual({
      codeEtat: 405,
      contenu: { title: 'Refus', status: 405 },
    });
  });

  it('rend les octets d’un contenu binaire, le texte d’un contenu texte, rien pour un contenu vide', async () => {
    const binaire = transport(() => new Response(new Uint8Array([37, 80, 68, 70]), { status: 200, headers: { 'content-type': 'application/pdf' } }));
    const pdf = await new ClientHttp(BASE, { transport: binaire.envoyer }).envoyer({ methode: 'GET', chemin: 'pdf' });
    expect(pdf.contenu).toEqual(new Uint8Array([37, 80, 68, 70]));

    const texte = transport(() => new Response('bonjour', { status: 200, headers: { 'content-type': 'text/plain' } }));
    expect((await new ClientHttp(BASE, { transport: texte.envoyer }).envoyer({ methode: 'GET', chemin: 't' })).contenu).toBe('bonjour');

    const vide = transport(() => new Response(null, { status: 204 }));
    expect(await new ClientHttp(BASE, { transport: vide.envoyer }).envoyer({ methode: 'DELETE', chemin: 'v' })).toEqual({
      codeEtat: 204,
      contenu: undefined,
    });
  });

  it('un échec de l’appel (réseau, délai) rend erreurDetectee, sans détail technique', async () => {
    const echec: TransportHttp = () => Promise.reject(new Error('connexion refusée : détail technique'));
    expect(await new ClientHttp(BASE, { transport: echec }).envoyer({ methode: 'GET', chemin: 'x' })).toEqual({
      erreurDetectee: true,
      codeEtat: 0,
    });
  });

  it('un contenu annoncé au-delà du plafond est traité comme un échec', async () => {
    const doublure = transport(() => new Response('x', { status: 200, headers: { 'content-length': String(TAILLE_MAX_REPONSE_HTTP + 1) } }));
    expect(await new ClientHttp(BASE, { transport: doublure.envoyer }).envoyer({ methode: 'GET', chemin: 'x' })).toEqual({
      erreurDetectee: true,
      codeEtat: 0,
    });
  });
});
