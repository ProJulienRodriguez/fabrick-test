import { CoffrePort, nomDeSecret } from '../securite/coffre';
import { ParametresPort } from '../socle/ports-du-socle';
import { ClockPort } from '../time/clock';
import { type CanalSmtp, type OuvrirCanalSmtp, ouvrirCanalSmtp, type ReponseSmtp } from './canal-smtp';
import { CourrielPort, type MessageCourriel, type ResultatEnvoiCourriel } from './courriel';
import { adresseAcceptable, composerMessage } from './message-mime';

/*
 * Adaptateur SMTP du port « courriel » (DEC-42). Compte lu dans les paramètres d'origine (famille « Dossier[Préférences]» :
 * EmailingSMTPAdresseServeur, EmailingSMTPNumPort, EmailingSMTPuser ; définitions du jeu d'essai, DECISIONS.md l. 1535)
 * et mot de passe lu au coffre sous le nom du paramètre EmailingSMTPMDP (DEC-21, DEC-42), jamais en clair ailleurs.
 * Connexion toujours chiffrée : TLS dès la connexion sur le port 465, STARTTLS exigé sinon (le mot de passe n'est
 * jamais envoyé en clair). Une session à la fois : une ouverture attend la fermeture de la précédente.
 * À reprendre : paramètres exacts de EmailOuvreSessionSMTP d'origine (mode de chiffrement, authentification, expéditeur
 * par défaut) non fournis ; choix ci-dessus à revoir par un expert avant mise en production (revue sécurité DEC-23).
 */

export const FAMILLE_COMPTE_SMTP = 'Dossier[Préférences]';
export const CLEFS_COMPTE_SMTP = {
  serveur: 'EmailingSMTPAdresseServeur',
  port: 'EmailingSMTPNumPort',
  utilisateur: 'EmailingSMTPuser',
  /** Nom du paramètre d'origine sous lequel le secret est rangé au coffre. */
  secret: 'EmailingSMTPMDP',
} as const;

const PORT_TLS_IMPLICITE = 465;

/** Messages de la cible (absents de l'origine, où ErreurInfo donnait le texte du moteur). */
export const MOTIF_SESSION_FERMEE = 'La session d’envoi des courriels n’est pas ouverte.';
export const MOTIF_ADRESSE_INVALIDE = 'Adresse de courriel invalide.';
export const MOTIF_REFUS_SERVEUR = 'Le serveur de messagerie a refusé le message.';
export const MOTIF_CONNEXION_PERDUE = 'La connexion au serveur de messagerie a été perdue.';

interface CompteSmtp {
  serveur: string;
  port: number;
  utilisateur: string;
  motDePasse: string;
}

/** Réponse inattendue du serveur (sans détail repris dans les messages destinés à l'utilisateur). */
class RefusSmtp extends Error {}

function exiger(reponse: ReponseSmtp, ...codes: number[]): ReponseSmtp {
  if (!codes.includes(reponse.code)) throw new RefusSmtp(`Réponse SMTP ${reponse.code}`);
  return reponse;
}

const offre = (reponse: ReponseSmtp, extension: string): boolean =>
  reponse.lignes.some((ligne) => ligne.trim().toUpperCase().split(' ')[0] === extension);

/** Numéro de port lisible (1 à 65535), sinon undefined. */
function numeroDePort(texte: string): number | undefined {
  const numero = /^\d{1,5}$/.test(texte.trim()) ? Number(texte.trim()) : 0;
  return numero >= 1 && numero <= 65535 ? numero : undefined;
}

export class CourrielSmtp extends CourrielPort {
  private canal: CanalSmtp | undefined;
  private utilisateur = '';
  private file: Promise<void> = Promise.resolve();
  private liberer: (() => void) | undefined;

  constructor(
    private readonly parametres: ParametresPort,
    private readonly coffre: CoffrePort,
    private readonly horloge: ClockPort,
    private readonly ouvrir: OuvrirCanalSmtp = ouvrirCanalSmtp,
    /** Nom annoncé par EHLO. */
    private readonly nomDuClient = 'localhost',
  ) {
    super();
  }

  /** Faux si le compte est incomplet ou la connexion impossible ; une erreur métier (coffre non branché…) remonte. */
  async ouvrirSession(): Promise<boolean> {
    await this.prendreLaMain();
    try {
      const compte = await this.lireCompte();
      this.canal = compte ? await this.etablir(compte).catch(() => undefined) : undefined;
      this.utilisateur = compte?.utilisateur ?? '';
    } catch (erreur) {
      this.rendreLaMain();
      throw erreur;
    }
    if (!this.canal) this.rendreLaMain();
    return this.canal !== undefined;
  }

  async envoyer(message: MessageCourriel): Promise<ResultatEnvoiCourriel> {
    const canal = this.canal;
    if (!canal) return { envoye: false, motif: MOTIF_SESSION_FERMEE };
    const expediteur = message.expediteur?.trim() || this.utilisateur;
    const adresses = [expediteur, ...message.destinataires];
    if (message.destinataires.length === 0 || !adresses.every(adresseAcceptable)) return { envoye: false, motif: MOTIF_ADRESSE_INVALIDE };
    try {
      exiger(await canal.commande(`MAIL FROM:<${expediteur}>`), 250);
      for (const adresse of message.destinataires) exiger(await canal.commande(`RCPT TO:<${adresse}>`), 250, 251);
      exiger(await canal.commande('DATA'), 354);
      exiger(await canal.contenu(composerMessage(message, expediteur, this.horloge.now())), 250);
      return { envoye: true };
    } catch (erreur) {
      if (!(erreur instanceof RefusSmtp)) return { envoye: false, motif: MOTIF_CONNEXION_PERDUE };
      await canal.commande('RSET').catch(() => undefined);
      return { envoye: false, motif: MOTIF_REFUS_SERVEUR };
    }
  }

  async fermerSession(): Promise<void> {
    const canal = this.canal;
    this.canal = undefined;
    this.utilisateur = '';
    if (canal) {
      await canal.commande('QUIT').catch(() => undefined);
      await canal.fermer().catch(() => undefined);
    }
    this.rendreLaMain();
  }

  private async lireCompte(): Promise<CompteSmtp | undefined> {
    const lire = async (clef: string): Promise<string> => ((await this.parametres.lire(FAMILLE_COMPTE_SMTP, clef)) ?? '').trim();
    const serveur = await lire(CLEFS_COMPTE_SMTP.serveur);
    const port = numeroDePort(await lire(CLEFS_COMPTE_SMTP.port));
    if (serveur === '' || port === undefined) return undefined;
    const utilisateur = await lire(CLEFS_COMPTE_SMTP.utilisateur);
    const secret = utilisateur === '' ? undefined : await this.coffre.lire(nomDeSecret(FAMILLE_COMPTE_SMTP, CLEFS_COMPTE_SMTP.secret));
    return { serveur, port, utilisateur, motDePasse: secret ?? '' };
  }

  private async etablir(compte: CompteSmtp): Promise<CanalSmtp> {
    const tlsImplicite = compte.port === PORT_TLS_IMPLICITE;
    const canal = await this.ouvrir(compte.serveur, compte.port, tlsImplicite);
    try {
      exiger(await canal.accueil(), 220);
      const capacites = exiger(await canal.commande(`EHLO ${this.nomDuClient}`), 250);
      if (!tlsImplicite) {
        if (!offre(capacites, 'STARTTLS')) throw new RefusSmtp('STARTTLS absent');
        exiger(await canal.commande('STARTTLS'), 220);
        await canal.passerEnTls(compte.serveur);
        exiger(await canal.commande(`EHLO ${this.nomDuClient}`), 250);
      }
      if (compte.utilisateur !== '') {
        const jeton = Buffer.from(`\u0000${compte.utilisateur}\u0000${compte.motDePasse}`, 'utf8').toString('base64');
        exiger(await canal.commande(`AUTH PLAIN ${jeton}`), 235);
      }
      return canal;
    } catch (erreur) {
      await canal.fermer().catch(() => undefined);
      throw erreur;
    }
  }

  /** Attend la fin de la session précédente (adaptateur partagé par tout le processus). */
  private async prendreLaMain(): Promise<void> {
    const precedente = this.file;
    let liberer: () => void = () => undefined;
    this.file = new Promise<void>((resoudre) => {
      liberer = resoudre;
    });
    await precedente;
    this.liberer = liberer;
  }

  private rendreLaMain(): void {
    const liberer = this.liberer;
    this.liberer = undefined;
    liberer?.();
  }
}
