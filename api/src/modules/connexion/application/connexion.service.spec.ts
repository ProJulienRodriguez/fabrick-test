import { BusinessError } from '../../../core/errors/business-error';
import { IdentifiantsSequentiels } from '../../../core/ids/identifiants';
import { EmpreinteMotDePasseDoublure } from '../../../core/securite/empreinte-mot-de-passe';
import { SessionsEnMemoire } from '../../../core/securite/sessions';
import { FixedClock } from '../../../core/time/clock';
import { MESSAGE_ERREUR_AUTHENTIFICATION, MESSAGE_IDENTIFIANTS_INCORRECTS } from '../domain/rules/connexion';
import { MESSAGE_CRITERES_NON_RESPECTES } from '../domain/rules/criteres-mot-de-passe';
import { MESSAGE_MOT_DE_PASSE_EXPIRE } from '../domain/rules/expiration-mot-de-passe';
import {
  MESSAGE_ANCIEN_INCORRECT,
  MESSAGE_MOT_DE_PASSE_DEJA_UTILISE,
  MESSAGE_NOUVEAU_EGAL_ANCIEN,
} from '../domain/rules/modification-mot-de-passe';
import { ComptesEnMemoire } from '../infrastructure/comptes-en-memoire';
import { InMemoryGpuHistoMdpRepository } from '../infrastructure/persistence/gpu-histomdp.repository';
import { ConnexionService } from './connexion.service';
import { ComptesPort, type Compte } from './ports/comptes.port';

/** Valeurs FICTIVES de test (doublure d'empreinte « $doublure$… », jamais en production). */
const SECRET_ACTUEL = ['Essai', 'Actuel', '2025'].join('');
const SECRET_NOUVEAU = ['Essai', 'Nouveau', '2025'].join('');
const SECRET_ANCIEN = ['Essai', 'Ancien', '2024'].join('');
const empreinte = (valeur: string): string => `$doublure$${valeur}`;

interface Options {
  comptes?: Compte[];
  semaines?: number;
  comptesPort?: ComptesPort;
}

async function preparer(options: Options = {}) {
  const horloge = new FixedClock(new Date(2025, 9, 6));
  const historique = new InMemoryGpuHistoMdpRepository();
  const comptes = new ComptesEnMemoire(
    options.comptes ?? [{ login: 'essai.actif', empreinte: empreinte(SECRET_ACTUEL), motDePasseASaisir: false, superviseur: false }],
  );
  const sessions = new SessionsEnMemoire(new IdentifiantsSequentiels(), horloge);
  const service = new ConnexionService(historique, options.comptesPort ?? comptes, new EmpreinteMotDePasseDoublure(), sessions, horloge, {
    semainesValiditeMotDePasse: options.semaines,
  });
  return { service, historique, comptes, sessions };
}

describe('ConnexionService › Se connecter', () => {
  it('saisie valide : ouvre une session et crée la ligne d’historique du jour (Cree_Histo_MotPasse)', async () => {
    const { service, historique, sessions } = await preparer();
    const ouverte = await service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_ACTUEL });
    expect(ouverte).toMatchObject({ login: 'essai.actif', superviseur: false });
    expect(await sessions.estConnecte('essai.actif')).toBe(true);
    expect(await historique.findAll()).toEqual([
      expect.objectContaining({ Login: 'essai.actif', Date_Maj: '2025-10-06', MotPasse1: '', MotPasse2: '', MotPasse3: '' }),
    ]);
  });

  it('ne recrée pas la ligne d’historique existante', async () => {
    const { service, historique } = await preparer();
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-09-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    await service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_ACTUEL });
    expect(await historique.findAll()).toHaveLength(1);
  });

  it('compte superviseur : la réponse l’indique (menu superviseur)', async () => {
    const { service } = await preparer({
      comptes: [{ login: 'essai.admin', empreinte: empreinte(SECRET_ACTUEL), motDePasseASaisir: false, superviseur: true }],
    });
    expect(await service.seConnecter({ login: 'essai.admin', motDePasse: SECRET_ACTUEL })).toMatchObject({ superviseur: true });
  });

  it('[CON-R5] première identification : refuse un mot de passe hors critères, sans ouvrir de session', async () => {
    const { service, sessions } = await preparer({
      comptes: [{ login: 'essai.nouveau', empreinte: '', motDePasseASaisir: true, superviseur: false }],
    });
    await expect(service.seConnecter({ login: 'essai.nouveau', motDePasse: 'court' })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_CRITERES_NON_RESPECTES),
    );
    expect(await sessions.estConnecte('essai.nouveau')).toBe(false);
  });

  it('[CON-R5] première identification : enregistre le mot de passe conforme et connecte', async () => {
    const { service, comptes } = await preparer({
      comptes: [{ login: 'essai.nouveau', empreinte: '', motDePasseASaisir: true, superviseur: false }],
    });
    await service.seConnecter({ login: 'essai.nouveau', motDePasse: SECRET_NOUVEAU });
    expect(await comptes.trouver('essai.nouveau')).toMatchObject({ empreinte: empreinte(SECRET_NOUVEAU), motDePasseASaisir: false });
  });

  it('[CON-R8] panne du registre des comptes : refus avec le message de la cible', async () => {
    class ComptesEnPanne extends ComptesPort {
      async trouver(): Promise<Compte | undefined> {
        throw new Error('panne');
      }
      async changerEmpreinte(): Promise<boolean> {
        return false;
      }
    }
    const { service } = await preparer({ comptesPort: new ComptesEnPanne() });
    await expect(service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_ACTUEL })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_ERREUR_AUTHENTIFICATION),
    );
  });

  it('[CON-R9] refuse un identifiant inconnu ou un mot de passe invalide, sans ouvrir de session', async () => {
    const { service, sessions, historique } = await preparer();
    await expect(service.seConnecter({ login: 'inconnu', motDePasse: SECRET_ACTUEL })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_IDENTIFIANTS_INCORRECTS),
    );
    await expect(service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_NOUVEAU })).rejects.toThrow(MESSAGE_IDENTIFIANTS_INCORRECTS);
    expect(await sessions.estConnecte('essai.actif')).toBe(false);
    expect(await historique.findAll()).toHaveLength(0);
  });

  it('[CON-R15] refuse la connexion d’un mot de passe expiré avec le message d’origine', async () => {
    const { service, historique, sessions } = await preparer({ semaines: 4 });
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    await expect(service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_ACTUEL })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_EXPIRE),
    );
    expect(await sessions.estConnecte('essai.actif')).toBe(false);
  });

  it('fermeture de session : la session n’est plus ouverte', async () => {
    const { service, sessions } = await preparer();
    const { jeton } = await service.seConnecter({ login: 'essai.actif', motDePasse: SECRET_ACTUEL });
    await service.seDeconnecter(jeton);
    expect(await sessions.estConnecte('essai.actif')).toBe(false);
  });
});

describe('ConnexionService › Expiration (sortie du champ Identifiant)', () => {
  it('[CON-R15] mot de passe expiré : refus avec le message d’origine', async () => {
    const { service, historique } = await preparer({ semaines: 4 });
    await historique.create({ Login: 'essai.expire', Date_Maj: '2025-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    await expect(service.controlerExpiration('essai.expire')).rejects.toThrow(new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_EXPIRE));
  });

  it('[CON-R15] annonce les jours restants (100 au plus)', async () => {
    const { service, historique } = await preparer({ semaines: 4 });
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-10-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    expect(await service.controlerExpiration('essai.actif')).toEqual({ expire: false, joursRestants: 23 });
  });

  it('[CON-R15] sans durée réglée (exploitation), aucune expiration', async () => {
    const { service, historique } = await preparer();
    await historique.create({ Login: 'essai.expire', Date_Maj: '2000-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    expect(await service.controlerExpiration('essai.expire')).toEqual({ expire: false, joursRestants: null });
  });
});

describe('ConnexionService › Enregistrer le mot de passe', () => {
  const demande = { login: 'essai.actif', ancienMotDePasse: SECRET_ACTUEL, nouveauMotDePasse: SECRET_NOUVEAU };

  it('saisie valide : change le mot de passe et range l’ancien dans l’historique (Maj_Histo_MotPasse)', async () => {
    const { service, historique, comptes } = await preparer();
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-01-01', MotPasse1: 'h1', MotPasse2: 'h2', MotPasse3: 'h3' });
    expect(await service.modifierMotDePasse(demande)).toEqual({ expire: false, joursRestants: null });
    expect(await comptes.trouver('essai.actif')).toMatchObject({ empreinte: empreinte(SECRET_NOUVEAU) });
    expect(await historique.findAll()).toEqual([
      expect.objectContaining({ Date_Maj: '2025-10-06', MotPasse1: empreinte(SECRET_ACTUEL), MotPasse2: 'h1', MotPasse3: 'h2' }),
    ]);
  });

  it('saisie valide sans historique : crée la ligne puis la met à jour', async () => {
    const { service, historique } = await preparer();
    await service.modifierMotDePasse(demande);
    expect(await historique.findAll()).toEqual([
      expect.objectContaining({ Login: 'essai.actif', Date_Maj: '2025-10-06', MotPasse1: empreinte(SECRET_ACTUEL), MotPasse2: '', MotPasse3: '' }),
    ]);
  });

  it('contrôle n° 1 : refuse un nouveau mot de passe hors critères', async () => {
    const { service } = await preparer();
    await expect(service.modifierMotDePasse({ ...demande, nouveauMotDePasse: 'court' })).rejects.toThrow(MESSAGE_CRITERES_NON_RESPECTES);
  });

  it('contrôle n° 2 : refuse un nouveau mot de passe égal à l’ancien', async () => {
    const { service } = await preparer();
    await expect(service.modifierMotDePasse({ ...demande, nouveauMotDePasse: SECRET_ACTUEL })).rejects.toThrow(MESSAGE_NOUVEAU_EGAL_ANCIEN);
  });

  it('contrôle n° 3 : refuse un ancien mot de passe incorrect, sans rien modifier', async () => {
    const { service, comptes } = await preparer();
    await expect(service.modifierMotDePasse({ ...demande, ancienMotDePasse: SECRET_ANCIEN })).rejects.toThrow(MESSAGE_ANCIEN_INCORRECT);
    expect(await comptes.trouver('essai.actif')).toMatchObject({ empreinte: empreinte(SECRET_ACTUEL) });
  });

  it('contrôle n° 4 : refuse un des trois derniers mots de passe avec le message d’origine', async () => {
    const { service, historique, comptes } = await preparer();
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: empreinte(SECRET_NOUVEAU) });
    await expect(service.modifierMotDePasse(demande)).rejects.toThrow(new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_DEJA_UTILISE));
    expect(await comptes.trouver('essai.actif')).toMatchObject({ empreinte: empreinte(SECRET_ACTUEL) });
  });

  it('[CON-R15] après le changement, le mot de passe n’est plus expiré (Date_Maj du jour)', async () => {
    const { service, historique } = await preparer({ semaines: 4 });
    await historique.create({ Login: 'essai.actif', Date_Maj: '2025-01-01', MotPasse1: '', MotPasse2: '', MotPasse3: '' });
    await expect(service.controlerExpiration('essai.actif')).rejects.toThrow(MESSAGE_MOT_DE_PASSE_EXPIRE);
    expect(await service.modifierMotDePasse(demande)).toEqual({ expire: false, joursRestants: 28 });
  });
});
