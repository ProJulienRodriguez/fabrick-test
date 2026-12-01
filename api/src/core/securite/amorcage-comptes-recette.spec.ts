import { randomUUID } from 'node:crypto';
import { amorcerComptesRecette, RegistreComptesPort } from './amorcage-comptes-recette';
import { EmpreinteMotDePasseDoublure } from './empreinte-mot-de-passe';

class RegistreEnMemoire extends RegistreComptesPort {
  readonly comptes = new Map<string, string>();

  async existe(login: string): Promise<boolean> {
    return this.comptes.has(login);
  }

  async creer(login: string, empreinte: string): Promise<void> {
    this.comptes.set(login, empreinte);
  }
}

describe('amorcerComptesRecette', () => {
  const empreintes = new EmpreinteMotDePasseDoublure();

  it('ne crée rien sans réglage', async () => {
    const registre = new RegistreEnMemoire();
    expect(await amorcerComptesRecette([], empreintes, registre)).toEqual([]);
    expect(registre.comptes.size).toBe(0);
  });

  it('crée les comptes absents avec une empreinte, sans toucher un compte existant', async () => {
    const registre = new RegistreEnMemoire();
    registre.comptes.set('existant', 'empreinte-inchangee');
    const secret = randomUUID();
    const crees = await amorcerComptesRecette(
      [
        { login: 'essai', motDePasse: secret },
        { login: 'existant', motDePasse: randomUUID() },
      ],
      empreintes,
      registre,
    );
    expect(crees).toEqual(['essai']);
    expect(await empreintes.correspond(secret, registre.comptes.get('essai')!)).toBe(true);
    expect(registre.comptes.get('existant')).toBe('empreinte-inchangee');
  });
});
