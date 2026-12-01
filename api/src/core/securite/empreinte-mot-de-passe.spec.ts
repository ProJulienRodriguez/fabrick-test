import { randomUUID } from 'node:crypto';
import { EmpreinteMotDePasseDoublure, EmpreinteScrypt, SCRYPT_PRODUCTION } from './empreinte-mot-de-passe';

/** Coût réduit pour la rapidité des tests ; le coût de production est vérifié une fois. */
const RAPIDE = { ln: 4, r: 8, p: 1 };

describe('EmpreinteScrypt', () => {
  const empreintes = new EmpreinteScrypt(RAPIDE);

  it('calcule une empreinte PHC salée, préfixée $scrypt$, différente à chaque calcul', async () => {
    const secret = randomUUID();
    const premiere = await empreintes.calculer(secret);
    expect(premiere).toMatch(/^\$scrypt\$ln=4,r=8,p=1\$[A-Za-z0-9+/]+\$[A-Za-z0-9+/]+$/);
    expect(premiere).not.toContain(secret);
    expect(await empreintes.calculer(secret)).not.toBe(premiere);
  });

  it('reconnaît le bon mot de passe et refuse un autre', async () => {
    const secret = randomUUID();
    const empreinte = await empreintes.calculer(secret);
    expect(await empreintes.correspond(secret, empreinte)).toBe(true);
    expect(await empreintes.correspond(`${secret}x`, empreinte)).toBe(false);
  });

  it('refuse une empreinte illisible ou d’un autre algorithme', async () => {
    expect(await empreintes.correspond('a', '')).toBe(false);
    expect(await empreintes.correspond('a', '$argon2id$v=19$m=19456,t=2,p=1$abc$def')).toBe(false);
    expect(await empreintes.correspond('a', '$scrypt$ln=x,r=8,p=1$abc$def')).toBe(false);
  });

  it('signale une empreinte à recalculer quand l’algorithme ou les paramètres changent', async () => {
    const empreinte = await empreintes.calculer(randomUUID());
    expect(empreintes.aRecalculer(empreinte)).toBe(false);
    expect(new EmpreinteScrypt(SCRYPT_PRODUCTION).aRecalculer(empreinte)).toBe(true);
    expect(empreintes.aRecalculer('$argon2id$v=19$m=19456,t=2,p=1$abc$def')).toBe(true);
  });

  it('calcule avec les paramètres de production (N=2^17, r=8, p=1, mémoire admise)', async () => {
    const production = new EmpreinteScrypt();
    const secret = randomUUID();
    const empreinte = await production.calculer(secret);
    expect(empreinte.startsWith('$scrypt$ln=17,r=8,p=1$')).toBe(true);
    expect(await production.correspond(secret, empreinte)).toBe(true);
  }, 20_000);
});

describe('EmpreinteMotDePasseDoublure', () => {
  it('reconnaît le mot de passe dont elle a calculé l’empreinte', async () => {
    const doublure = new EmpreinteMotDePasseDoublure();
    const secret = randomUUID();
    expect(await doublure.correspond(secret, await doublure.calculer(secret))).toBe(true);
    expect(await doublure.correspond('autre', await doublure.calculer(secret))).toBe(false);
  });
});
