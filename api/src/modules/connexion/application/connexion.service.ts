import { Inject, Injectable } from '@nestjs/common';
import { EmpreinteMotDePassePort } from '../../../core/securite/empreinte-mot-de-passe';
import { SessionsPort } from '../../../core/securite/sessions';
import { ClockPort } from '../../../core/time/clock';
import type { GpuHistoMdp } from '../domain/gpu-histomdp';
import { exigerConnexionReussie, exigerMotDePassePremiereIdentification, type ResultatAuthentification } from '../domain/rules/connexion';
import { etatExpiration, exigerMotDePasseNonExpire, type EtatExpiration } from '../domain/rules/expiration-mot-de-passe';
import { empreintesConservees, historiqueApresChangement, historiqueInitial } from '../domain/rules/historique-mot-de-passe';
import {
  exigerAncienMotDePasseVerifie,
  exigerModificationReussie,
  exigerMotDePasseNonReutilise,
  exigerNouveauDifferentDeLAncien,
  exigerNouveauMotDePasseValide,
} from '../domain/rules/modification-mot-de-passe';
import { ComptesPort, type Compte } from './ports/comptes.port';
import { GpuHistoMdpRepository } from './ports/gpu-histomdp.repository';
import { REGLAGES_CONNEXION, type ReglagesConnexion } from './reglages-connexion';

export interface DemandeConnexion {
  login: string;
  motDePasse: string;
}

export interface ConnexionOuverte {
  login: string;
  /** goUtilisateur.Superviseur : l'écran affiche le menu superviseur (SEL_Action) au lieu de se fermer. */
  superviseur: boolean;
  /** Jeton de session, posé en cookie par le contrôleur (jamais renvoyé dans le corps). */
  jeton: string;
}

export interface DemandeModificationMotDePasse {
  login: string;
  ancienMotDePasse: string;
  nouveauMotDePasse: string;
}

/** Date du jour AAAA-MM-JJ (DateSys), d'après l'horloge injectée, en heure locale du serveur. */
function dateDuJour(horloge: ClockPort): string {
  const maintenant = horloge.now();
  const deux = (n: number): string => String(n).padStart(2, '0');
  return `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
}

/**
 * Cas d'usage de l'écran Connexion (Connexion), mode classique : « Se connecter »,
 * contrôle d'expiration à la sortie de l'identifiant, « Enregistrer le mot de passe », fermeture de session.
 * Règles d'origine : domain/rules/ (connexion.ts, expiration-mot-de-passe.ts, modification-mot-de-passe.ts).
 */
@Injectable()
export class ConnexionService {
  constructor(
    private readonly historique: GpuHistoMdpRepository,
    private readonly comptes: ComptesPort,
    private readonly empreintes: EmpreinteMotDePassePort,
    private readonly sessions: SessionsPort,
    private readonly horloge: ClockPort,
    @Inject(REGLAGES_CONNEXION) private readonly reglages: ReglagesConnexion,
  ) {}

  /** HLitRechercheDernier(GPU_HistoMdp, Login, login). */
  private async ligneDuLogin(login: string): Promise<GpuHistoMdp | undefined> {
    const lignes = (await this.historique.findAll()).filter((ligne) => ligne.Login === login);
    return lignes.at(-1);
  }

  /** [CON-R15] Controle_Validite_Expiration_MotPasse pour un login (sortie du champ Identifiant). */
  async etatExpiration(login: string): Promise<EtatExpiration> {
    const ligne = await this.ligneDuLogin(login);
    return etatExpiration(ligne?.Date_Maj, this.reglages.semainesValiditeMotDePasse, dateDuJour(this.horloge));
  }

  /** [CON-R15] refuse (400, message d'origine) un mot de passe expiré ; sinon rend les jours restants annoncés. */
  async controlerExpiration(login: string): Promise<EtatExpiration> {
    const etat = await this.etatExpiration(login);
    exigerMotDePasseNonExpire(etat);
    return etat;
  }

  /** gpwRechercheUtilisateur ; une panne du registre des comptes vaut gpwErreur ([CON-R8]). */
  private async trouverCompte(login: string): Promise<Compte | undefined> {
    try {
      return await this.comptes.trouver(login);
    } catch {
      exigerConnexionReussie('erreur');
      return undefined;
    }
  }

  /** gpwLogin(login, motDePasse) traduit : résultat de l'authentification par l'empreinte. */
  private async authentifier(compte: Compte | undefined, motDePasse: string): Promise<ResultatAuthentification> {
    if (!compte) return 'utilisateur_inconnu';
    try {
      return (await this.empreintes.correspond(motDePasse, compte.empreinte)) ? 'ok' : 'mot_de_passe_invalide';
    } catch {
      return 'erreur';
    }
  }

  /** « Se connecter » (Se connecter.Clic, ConnexionClassique puis FinConnexion). */
  async seConnecter(demande: DemandeConnexion): Promise<ConnexionOuverte> {
    let compte = await this.trouverCompte(demande.login);

    // [CON-R5] première identification : le mot de passe choisi doit respecter les critères, puis il est enregistré.
    if (compte?.motDePasseASaisir) {
      exigerMotDePassePremiereIdentification(true, demande.motDePasse);
      const empreinte = await this.empreintes.calculer(demande.motDePasse);
      await this.comptes.changerEmpreinte(compte.login, empreinte);
      compte = { ...compte, empreinte, motDePasseASaisir: false };
    }

    // [CON-R8] [CON-R9] [CON-R10] échec de la connexion.
    exigerConnexionReussie(await this.authentifier(compte, demande.motDePasse));
    const connecte = compte as Compte;

    // [CON-R15] à l'origine, un mot de passe expiré grise « Se connecter » (sortie de Login (nom d'utilisateur)) :
    // le serveur refuse donc la connexion (équivalent côté serveur du bouton grisé, déduction).
    await this.controlerExpiration(connecte.login);

    // Cree_Histo_MotPasse : première ligne d'historique du login.
    if (!(await this.ligneDuLogin(connecte.login))) {
      await this.historique.create(historiqueInitial(connecte.login, dateDuJour(this.horloge)));
    }

    // Empreinte d'un ancien algorithme : recalculée à la connexion (décision « Question EQ-BACK »).
    if (this.empreintes.aRecalculer(connecte.empreinte)) {
      await this.comptes.changerEmpreinte(connecte.login, await this.empreintes.calculer(demande.motDePasse));
    }

    // OnAuthentificationOK : ouverture de la session.
    const session = await this.sessions.ouvrir(connecte.login);
    return { login: connecte.login, superviseur: connecte.superviseur, jeton: session.jeton };
  }

  /** Fermeture de la session (décision « Connexion : quel périmètre » : ouverture et fermeture de session). */
  async seDeconnecter(jeton: string | undefined): Promise<void> {
    if (jeton) await this.sessions.fermer(jeton);
  }

  /** Controle_Validite_Redondance_MotPasse : le nouveau mot de passe correspond-il à chacune des trois empreintes ? */
  private async correspondances(ligne: GpuHistoMdp | undefined, nouveau: string): Promise<boolean[]> {
    const resultats: boolean[] = [];
    for (const empreinte of empreintesConservees(ligne)) {
      resultats.push(empreinte !== '' && (await this.empreintes.correspond(nouveau, empreinte)));
    }
    return resultats;
  }

  /** « Enregistrer le mot de passe » (Enregistrer le mot de passe.Clic) : contrôles n° 1 à 5 puis Maj_Histo_MotPasse. */
  async modifierMotDePasse(demande: DemandeModificationMotDePasse): Promise<EtatExpiration> {
    const { login, ancienMotDePasse, nouveauMotDePasse } = demande;
    // Contrôle n° 1 : critères du nouveau mot de passe.
    exigerNouveauMotDePasseValide(nouveauMotDePasse);
    // Contrôle n° 2 : nouveau = ancien.
    exigerNouveauDifferentDeLAncien(nouveauMotDePasse, ancienMotDePasse);
    // Contrôle n° 3 : gpwVérifieMotDePasse(Login (nom d'utilisateur), Ancien mot de passe).
    const compte = await this.comptes.trouver(login);
    exigerAncienMotDePasseVerifie((await this.authentifier(compte, ancienMotDePasse)) === 'ok');
    // Contrôle n° 4 : trois derniers mots de passe.
    const ligne = await this.ligneDuLogin(login);
    exigerMotDePasseNonReutilise(await this.correspondances(ligne, nouveauMotDePasse));
    // Contrôle n° 5 : gpwModifieUtilisateur.
    exigerModificationReussie(await this.comptes.changerEmpreinte(login, await this.empreintes.calculer(nouveauMotDePasse)));

    // Maj_Histo_MotPasse.
    const aujourdhui = dateDuJour(this.horloge);
    const existante = ligne ?? (await this.historique.create(historiqueInitial(login, aujourdhui)));
    const valeurs = historiqueApresChangement(existante, await this.empreintes.calculer(ancienMotDePasse), aujourdhui);
    await this.historique.update(String(existante.IDGPU_HistoMdp), valeurs);
    // Controle_Validite_Expiration_MotPasse : état rendu à l'écran (libellé de « Mot de passe oublié ? »).
    return this.etatExpiration(login);
  }
}
