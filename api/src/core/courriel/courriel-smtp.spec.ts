import { randomUUID } from 'node:crypto';
import { BusinessError } from '../errors/business-error';
import { CoffreEnMemoire, CoffreNonBranche, type CoffrePort, nomDeSecret } from '../securite/coffre';
import { ParametresEnMemoire } from '../socle/ports-du-socle';
import { FixedClock } from '../time/clock';
import type { CanalSmtp, OuvrirCanalSmtp, ReponseSmtp } from './canal-smtp';
import type { MessageCourriel } from './courriel';
import {
  CLEFS_COMPTE_SMTP,
  CourrielSmtp,
  FAMILLE_COMPTE_SMTP,
  MOTIF_ADRESSE_INVALIDE,
  MOTIF_CONNEXION_PERDUE,
  MOTIF_REFUS_SERVEUR,
  MOTIF_SESSION_FERMEE,
} from './courriel-smtp';

const reponse = (code: number, ...lignes: string[]): ReponseSmtp => ({ code, lignes: lignes.length > 0 ? lignes : ['ok'] });

/** Serveur simulé : répond d'après le début de chaque commande ; `refus` remplace une réponse attendue. */
class CanalSimule implements CanalSmtp {
  readonly commandes: string[] = [];
  readonly contenus: string[] = [];
  tls = false;
  ferme = false;
  coupure = false;

  constructor(
    private readonly refus: Readonly<Record<string, number>> = {},
    private readonly starttls = true,
  ) {}

  async accueil(): Promise<ReponseSmtp> {
    return reponse(this.refus.ACCUEIL ?? 220);
  }

  async commande(ligne: string): Promise<ReponseSmtp> {
    if (this.coupure) throw new Error('coupure');
    this.commandes.push(ligne);
    const verbe = ligne.split(/[ :]/)[0] ?? '';
    const attendu = { EHLO: 250, STARTTLS: 220, AUTH: 235, MAIL: 250, RCPT: 250, DATA: 354, RSET: 250, QUIT: 221 }[verbe] ?? 500;
    if (verbe === 'EHLO') return reponse(attendu, 'serveur', ...(this.starttls && !this.tls ? ['STARTTLS'] : []), 'AUTH PLAIN');
    return reponse(this.refus[verbe] ?? attendu);
  }

  async contenu(texte: string): Promise<ReponseSmtp> {
    this.contenus.push(texte);
    return reponse(this.refus.CONTENU ?? 250);
  }

  async passerEnTls(): Promise<void> {
    this.tls = true;
  }

  async fermer(): Promise<void> {
    this.ferme = true;
    this.tls = false;
  }
}

const SECRET = randomUUID();

function compte(port = '587', utilisateur = 'envoi'): ParametresEnMemoire {
  return new ParametresEnMemoire([
    [FAMILLE_COMPTE_SMTP, CLEFS_COMPTE_SMTP.serveur, 'smtp.exemple'],
    [FAMILLE_COMPTE_SMTP, CLEFS_COMPTE_SMTP.port, port],
    [FAMILLE_COMPTE_SMTP, CLEFS_COMPTE_SMTP.utilisateur, utilisateur],
  ]);
}

function adaptateur(
  canal: CanalSimule,
  parametres = compte(),
  coffre: CoffrePort = new CoffreEnMemoire([[nomDeSecret(FAMILLE_COMPTE_SMTP, CLEFS_COMPTE_SMTP.secret), SECRET]]),
): { courriel: CourrielSmtp; ouvertures: Array<{ serveur: string; port: number; tlsImplicite: boolean }> } {
  const ouvertures: Array<{ serveur: string; port: number; tlsImplicite: boolean }> = [];
  const ouvrir: OuvrirCanalSmtp = async (serveur, port, tlsImplicite) => {
    ouvertures.push({ serveur, port, tlsImplicite });
    return canal;
  };
  return { courriel: new CourrielSmtp(parametres, coffre, new FixedClock(new Date(Date.UTC(2025, 9, 6))), ouvrir), ouvertures };
}

const message: MessageCourriel = { destinataires: ['contact@exemple'], sujet: 'Objet', corps: 'Corps', confirmationLecture: false, piecesJointes: [] };

describe('CourrielSmtp (DEC-42)', () => {
  it('ouvre la session en STARTTLS puis s’authentifie avec le mot de passe lu au coffre', async () => {
    const canal = new CanalSimule();
    const { courriel, ouvertures } = adaptateur(canal);
    expect(await courriel.ouvrirSession()).toBe(true);
    expect(ouvertures).toEqual([{ serveur: 'smtp.exemple', port: 587, tlsImplicite: false }]);
    expect(canal.tls).toBe(true);
    const jeton = Buffer.from(`\u0000envoi\u0000${SECRET}`).toString('base64');
    expect(canal.commandes).toEqual(['EHLO localhost', 'STARTTLS', 'EHLO localhost', `AUTH PLAIN ${jeton}`]);
  });

  it('se connecte en TLS dès l’ouverture sur le port 465', async () => {
    const canal = new CanalSimule({}, false);
    const { courriel, ouvertures } = adaptateur(canal, compte('465'));
    expect(await courriel.ouvrirSession()).toBe(true);
    expect(ouvertures[0]?.tlsImplicite).toBe(true);
    expect(canal.commandes).not.toContain('STARTTLS');
  });

  it('n’ouvre pas la session sans STARTTLS proposé : le mot de passe n’est jamais envoyé en clair', async () => {
    const canal = new CanalSimule({}, false);
    const { courriel } = adaptateur(canal);
    expect(await courriel.ouvrirSession()).toBe(false);
    expect(canal.commandes.some((ligne) => ligne.startsWith('AUTH'))).toBe(false);
    expect(canal.ferme).toBe(true);
  });

  it('n’ouvre pas la session si l’authentification est refusée, ou si le serveur ou le port manque', async () => {
    expect(await adaptateur(new CanalSimule({ AUTH: 535 })).courriel.ouvrirSession()).toBe(false);
    expect(await adaptateur(new CanalSimule(), compte('')).courriel.ouvrirSession()).toBe(false);
    expect(await adaptateur(new CanalSimule(), compte('70000')).courriel.ouvrirSession()).toBe(false);
  });

  it('sans utilisateur, ni coffre ni authentification ; coffre non branché avec utilisateur : 501', async () => {
    const canal = new CanalSimule();
    expect(await adaptateur(canal, compte('587', ''), new CoffreNonBranche()).courriel.ouvrirSession()).toBe(true);
    expect(canal.commandes.some((ligne) => ligne.startsWith('AUTH'))).toBe(false);
    await expect(adaptateur(new CanalSimule(), compte(), new CoffreNonBranche()).courriel.ouvrirSession()).rejects.toBeInstanceOf(BusinessError);
  });

  it('envoie le message : expéditeur du message, sinon le compte ; destinataires ; contenu', async () => {
    const canal = new CanalSimule();
    const { courriel } = adaptateur(canal);
    await courriel.ouvrirSession();
    expect(await courriel.envoyer(message)).toEqual({ envoye: true });
    expect(await courriel.envoyer({ ...message, expediteur: 'cave@exemple' })).toEqual({ envoye: true });
    expect(canal.commandes.filter((ligne) => ligne.startsWith('MAIL'))).toEqual(['MAIL FROM:<envoi>', 'MAIL FROM:<cave@exemple>']);
    expect(canal.commandes).toContain('RCPT TO:<contact@exemple>');
    expect(canal.contenus).toHaveLength(2);
    await courriel.fermerSession();
    expect(canal.commandes.at(-1)).toBe('QUIT');
    expect(canal.ferme).toBe(true);
  });

  it('rend un motif sans détail technique : refus du serveur (puis RSET), coupure, adresse invalide, session fermée', async () => {
    const refus = new CanalSimule({ RCPT: 550 });
    const premier = adaptateur(refus).courriel;
    await premier.ouvrirSession();
    expect(await premier.envoyer(message)).toEqual({ envoye: false, motif: MOTIF_REFUS_SERVEUR });
    expect(refus.commandes.at(-1)).toBe('RSET');
    expect(await premier.envoyer({ ...message, destinataires: ['a@exemple>\r\nRCPT TO:<b'] })).toEqual({ envoye: false, motif: MOTIF_ADRESSE_INVALIDE });
    expect(await premier.envoyer({ ...message, destinataires: [] })).toEqual({ envoye: false, motif: MOTIF_ADRESSE_INVALIDE });
    refus.coupure = true;
    expect(await premier.envoyer(message)).toEqual({ envoye: false, motif: MOTIF_CONNEXION_PERDUE });
    await premier.fermerSession();
    expect(await premier.envoyer(message)).toEqual({ envoye: false, motif: MOTIF_SESSION_FERMEE });
  });

  it('une seule session à la fois : la seconde ouverture attend la fermeture de la première', async () => {
    const { courriel } = adaptateur(new CanalSimule());
    expect(await courriel.ouvrirSession()).toBe(true);
    let seconde = false;
    const attente = courriel.ouvrirSession().then((ouverte) => {
      seconde = ouverte;
    });
    await new Promise((resoudre) => setImmediate(resoudre));
    expect(seconde).toBe(false);
    await courriel.fermerSession();
    await attente;
    expect(seconde).toBe(true);
    await courriel.fermerSession();
  });
});
