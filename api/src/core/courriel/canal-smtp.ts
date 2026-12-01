import { connect as connecterTcp, type Socket } from 'node:net';
import type { Duplex } from 'node:stream';
import { connect as connecterTls } from 'node:tls';

/*
 * Canal SMTP (RFC 5321) sur une socket Node, sans dépendance : commandes ligne à ligne, réponses multi-lignes,
 * passage en TLS (STARTTLS, RFC 3207) avec vérification du certificat et du nom du serveur (défaut de node:tls).
 * À revoir par un expert avant mise en production (revue sécurité DEC-23) : client minimal écrit faute de
 * dépendance validée (par exemple nodemailer).
 */

/** Réponse du serveur : code à trois chiffres (0 si illisible) et texte de chaque ligne. */
export interface ReponseSmtp {
  code: number;
  lignes: string[];
}

/** Canal vers le serveur SMTP, remplacé par une doublure dans les tests de l'adaptateur. */
export interface CanalSmtp {
  /** Réponse d'accueil du serveur. */
  accueil(): Promise<ReponseSmtp>;
  /** Envoie une commande (sans fin de ligne) et rend la réponse. */
  commande(ligne: string): Promise<ReponseSmtp>;
  /** Envoie le contenu d'un message (après DATA, déjà terminé par « . ») et rend la réponse. */
  contenu(texte: string): Promise<ReponseSmtp>;
  /** Passe la connexion en TLS (après la réponse 220 à STARTTLS). */
  passerEnTls(serveur: string): Promise<void>;
  fermer(): Promise<void>;
}

/** Ouvre un canal vers `serveur:port`, en TLS dès la connexion si `tlsImplicite`. */
export type OuvrirCanalSmtp = (serveur: string, port: number, tlsImplicite: boolean) => Promise<CanalSmtp>;

/** Délai sans réponse au-delà duquel la connexion est abandonnée (millisecondes). */
export const DELAI_SMTP = 30_000;

interface Attente {
  resoudre: (reponse: ReponseSmtp) => void;
  rejeter: (erreur: Error) => void;
}

/** Découpe les données reçues en réponses SMTP complètes (dernière ligne : code suivi d'un espace ou seul). */
export class LecteurReponsesSmtp {
  private tampon = '';
  private lignes: string[] = [];
  private readonly pretes: ReponseSmtp[] = [];
  private readonly attentes: Attente[] = [];
  private erreur: Error | undefined;

  recevoir(donnees: string): void {
    this.tampon += donnees;
    let fin = this.tampon.indexOf('\n');
    while (fin >= 0) {
      this.ligne(this.tampon.slice(0, fin).replace(/\r$/, ''));
      this.tampon = this.tampon.slice(fin + 1);
      fin = this.tampon.indexOf('\n');
    }
  }

  echouer(erreur: Error): void {
    this.erreur ??= erreur;
    for (const attente of this.attentes.splice(0)) attente.rejeter(this.erreur);
  }

  suivante(): Promise<ReponseSmtp> {
    const prete = this.pretes.shift();
    if (prete) return Promise.resolve(prete);
    if (this.erreur) return Promise.reject(this.erreur);
    return new Promise((resoudre, rejeter) => this.attentes.push({ resoudre, rejeter }));
  }

  private ligne(ligne: string): void {
    this.lignes.push(ligne.slice(4));
    if (ligne.charAt(3) === '-') return;
    const code = /^\d{3}$/.test(ligne.slice(0, 3)) ? Number(ligne.slice(0, 3)) : 0;
    const reponse = { code, lignes: this.lignes };
    this.lignes = [];
    const attente = this.attentes.shift();
    if (attente) attente.resoudre(reponse);
    else this.pretes.push(reponse);
  }
}

/** Canal SMTP sur un flux (socket TCP ou TLS). */
export class CanalSmtpSurFlux implements CanalSmtp {
  private flux!: Duplex;
  private lecteur!: LecteurReponsesSmtp;

  constructor(flux: Duplex) {
    this.brancher(flux);
  }

  accueil(): Promise<ReponseSmtp> {
    return this.lecteur.suivante();
  }

  commande(ligne: string): Promise<ReponseSmtp> {
    return this.contenu(`${ligne}\r\n`);
  }

  contenu(texte: string): Promise<ReponseSmtp> {
    const reponse = this.lecteur.suivante();
    this.flux.write(texte, 'utf8');
    return reponse;
  }

  async passerEnTls(serveur: string): Promise<void> {
    const brut = this.flux;
    brut.removeAllListeners('data');
    brut.removeAllListeners('close');
    const securise = await attendreConnexion(connecterTls({ socket: brut, servername: serveur }), 'secureConnect');
    // RFC 3207 § 4.2 : rien de ce qui a été reçu avant le passage en TLS n'est conservé (nouveau lecteur).
    this.brancher(securise);
  }

  async fermer(): Promise<void> {
    this.flux.destroy();
  }

  private brancher(flux: Duplex): void {
    const lecteur = new LecteurReponsesSmtp();
    flux.on('data', (donnees: Buffer | string) => lecteur.recevoir(donnees.toString()));
    flux.on('error', (erreur: Error) => lecteur.echouer(erreur));
    flux.on('close', () => lecteur.echouer(new Error('Connexion fermée.')));
    this.flux = flux;
    this.lecteur = lecteur;
  }
}

/** Attend l'établissement de la connexion ; au-delà de DELAI_SMTP sans échange, la socket est détruite. */
function attendreConnexion<T extends Socket>(flux: T, evenement: 'connect' | 'secureConnect'): Promise<T> {
  flux.setTimeout(DELAI_SMTP, () => flux.destroy(new Error('Délai dépassé.')));
  return new Promise((resoudre, rejeter) => {
    flux.once('error', rejeter);
    flux.once(evenement, () => {
      flux.off('error', rejeter);
      resoudre(flux);
    });
  });
}

/** Ouverture réelle : TCP puis STARTTLS, ou TLS dès la connexion (port 465). */
export const ouvrirCanalSmtp: OuvrirCanalSmtp = async (serveur, port, tlsImplicite) => {
  const flux = tlsImplicite
    ? await attendreConnexion(connecterTls({ host: serveur, port, servername: serveur }), 'secureConnect')
    : await attendreConnexion(connecterTcp({ host: serveur, port }), 'connect');
  return new CanalSmtpSurFlux(flux);
};
