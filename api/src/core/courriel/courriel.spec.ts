import { lireReglagesCourriel } from '../config/env';
import { BusinessError } from '../errors/business-error';
import { courrielSelonReglage } from '../socle/fournisseurs';
import { CourrielEnMemoire, CourrielNonBranche, type MessageCourriel, MESSAGE_COURRIEL_NON_BRANCHE } from './courriel';
import { CourrielSmtp } from './courriel-smtp';

const message = (destinataires: string[]): MessageCourriel => ({
  destinataires,
  sujet: 'Objet',
  corps: 'Corps',
  confirmationLecture: false,
  piecesJointes: [],
});

describe('CourrielPort (DEC-42)', () => {
  it('la doublure ouvre la session, retient les messages sans envoi réel, puis ferme', async () => {
    const courriel = new CourrielEnMemoire();
    expect(await courriel.ouvrirSession()).toBe(true);
    expect(await courriel.envoyer(message(['contact@exemple']))).toEqual({ envoye: true });
    expect(courriel.envoyes).toHaveLength(1);
    await courriel.fermerSession();
    expect(courriel.sessionOuverte).toBe(false);
  });

  it('la doublure simule une connexion impossible et un destinataire refusé', async () => {
    expect(await new CourrielEnMemoire(false).ouvrirSession()).toBe(false);
    const courriel = new CourrielEnMemoire(true, ['refuse@exemple'], 'Refus.');
    expect(await courriel.envoyer(message(['refuse@exemple']))).toEqual({ envoye: false, motif: 'Refus.' });
    expect(courriel.envoyes).toEqual([]);
  });

  it('non branché, l’ouverture et l’envoi sont refusés en 501', async () => {
    const courriel = new CourrielNonBranche();
    await expect(courriel.ouvrirSession()).rejects.toEqual(new BusinessError('not_implemented', MESSAGE_COURRIEL_NON_BRANCHE));
    await expect(courriel.envoyer()).rejects.toBeInstanceOf(BusinessError);
    await expect(courriel.fermerSession()).resolves.toBeUndefined();
  });

  it('COURRIEL_DOUBLURE est inactif par défaut ; actif, la doublure est retenue, sinon l’adaptateur SMTP', () => {
    expect(lireReglagesCourriel({}).doublure).toBe(false);
    expect(lireReglagesCourriel({ COURRIEL_DOUBLURE: '0' }).doublure).toBe(false);
    expect(lireReglagesCourriel({ COURRIEL_DOUBLURE: '1' }).doublure).toBe(true);
    expect(courrielSelonReglage(true)).toBeInstanceOf(CourrielEnMemoire);
    expect(courrielSelonReglage(false)).toBeInstanceOf(CourrielSmtp);
  });
});
