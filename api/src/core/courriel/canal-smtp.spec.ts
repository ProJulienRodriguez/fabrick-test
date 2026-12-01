import { PassThrough } from 'node:stream';
import { CanalSmtpSurFlux, LecteurReponsesSmtp } from './canal-smtp';

describe('LecteurReponsesSmtp', () => {
  it('rend une réponse sur une ligne et une réponse sur plusieurs lignes, même reçues en morceaux', async () => {
    const lecteur = new LecteurReponsesSmtp();
    lecteur.recevoir('220 serveur prêt\r\n250-serveur\r\n250-STAR');
    lecteur.recevoir('TTLS\r\n250 AUTH PLAIN\r\n');
    expect(await lecteur.suivante()).toEqual({ code: 220, lignes: ['serveur prêt'] });
    expect(await lecteur.suivante()).toEqual({ code: 250, lignes: ['serveur', 'STARTTLS', 'AUTH PLAIN'] });
  });

  it('attend une réponse pas encore reçue ; une ligne sans code donne 0', async () => {
    const lecteur = new LecteurReponsesSmtp();
    const attendue = lecteur.suivante();
    lecteur.recevoir('illisible\n');
    expect((await attendue).code).toBe(0);
  });

  it('rejette les attentes en cours et suivantes après une erreur de connexion', async () => {
    const lecteur = new LecteurReponsesSmtp();
    const attendue = lecteur.suivante();
    lecteur.echouer(new Error('coupure'));
    await expect(attendue).rejects.toThrow('coupure');
    await expect(lecteur.suivante()).rejects.toThrow('coupure');
  });
});

describe('CanalSmtpSurFlux', () => {
  it('écrit chaque commande terminée par CRLF et rend la réponse du serveur', async () => {
    const flux = new PassThrough();
    const ecrit: string[] = [];
    flux.write = ((texte: string) => {
      ecrit.push(texte);
      if (texte.startsWith('EHLO')) flux.emit('data', Buffer.from('250 ok\r\n'));
      return true;
    }) as typeof flux.write;
    const canal = new CanalSmtpSurFlux(flux);
    flux.emit('data', Buffer.from('220 prêt\r\n'));
    expect((await canal.accueil()).code).toBe(220);
    expect((await canal.commande('EHLO localhost')).code).toBe(250);
    expect(ecrit).toEqual(['EHLO localhost\r\n']);
    await canal.fermer();
    await expect(canal.commande('NOOP')).rejects.toThrow('Connexion fermée.');
  });
});
