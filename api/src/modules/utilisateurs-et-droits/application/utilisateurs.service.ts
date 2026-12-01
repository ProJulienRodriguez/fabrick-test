import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { comparer } from '../../../core/persistence/lecture';
import { EmpreinteMotDePassePort } from '../../../core/securite/empreinte-mot-de-passe';
import { SessionsPort } from '../../../core/securite/sessions';
import { sansEmpreinte, type Utilisateur, type UtilisateurAffiche } from '../domain/utilisateur';
import {
  QUESTION_SUPPRESSION_UTILISATEUR,
  verifierChamps,
  verifierLoginLibre,
  verifierModificationEnregistree,
  verifierUtilisateurNonConnecte,
} from '../domain/rules/utilisateurs';
import { messageGroupeIntrouvable } from './groupes.service';
import { GroupeRepository } from './ports/groupe.repository';
import { UtilisateurRepository } from './ports/utilisateur.repository';

/** Saisie de Création/Modification d'un utilisateur : Login (nom d'utilisateur), Mot de passe, Confirmation du mot de passe, Nom, Prénom, Groupe d'utilisateurs, Options : superviseur. */
export interface SaisieUtilisateur {
  Login: string;
  /** Mot de passe. En modification, absent : le mot de passe n'est pas changé (l'empreinte ne se réaffiche pas). */
  motDePasse?: string;
  /** Confirmation du mot de passe. */
  confirmation?: string;
  Nom: string;
  Prenom: string;
  CodeGroupe: string;
  Superviseur: boolean;
}

/** Message de la cible, absent de l'origine (C_Utilisateur::Charger renvoie Null : l'origine ne fait rien). */
export function messageUtilisateurIntrouvable(login: string): string {
  return `Utilisateur ${login} introuvable`;
}

/**
 * Gestion des utilisateurs (liste, « Supprimer l'utilisateur ») et Création/Modification d'un utilisateur (fiche, « Créer », « Modifier »).
 *
 * Règles d'origine :
 * - Création/Modification d'un utilisateur.VerifierChamp l. 19, 25, 31, 37 (sans identifiant) : traduites (domain/rules/utilisateurs.ts).
 * - Création/Modification d'un utilisateur.Créer l. 17 : login déjà présent → « Impossible d'enregistrer le nouvel utilisateur. … ».
 * - Création/Modification d'un utilisateur.Modifier l. 15 : échec d'EnregistreModifications → « Erreur lors de la modification de
 *   l'utilisateur : » (sans HErreurInfo(), détail technique).
 * - [COM-R313] Supprimer : utilisateur connecté (SessionsPort.estConnecte) → refus.
 * - [COM-R314] (PAS gbInitialise), [COM-R315] (HChangeConnexion), [COM-R310] (HAjouteUtilisateur MySQL) :
 *   hors périmètre (DECISIONS.md, « Périmètre du lot L12 ») : mécanique du composant et du moteur WinDev.
 * - À reprendre : Création/Modification d'un utilisateur › Créer, « si HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe) → Des
 *   utilisateurs sont associés à ce groupe… » (spécification) : contrôle de C_Groupe:Supprimer atteint depuis
 *   EnregistreNouveau, dont le code est absent (DEC-11) ; on ne sait ni quand ni pourquoi il est appelé.
 * - Groupe choisi introuvable (C_Groupe::Charger = Null) : l'origine ne fait rien ; la cible répond 404.
 */
@Injectable()
export class UtilisateursService {
  constructor(
    private readonly utilisateurs: UtilisateurRepository,
    private readonly groupes: GroupeRepository,
    private readonly empreintes: EmpreinteMotDePassePort,
    private readonly sessions: SessionsPort,
  ) {}

  /** refreshListUtilisateurs : Login, Nom, Prenom, CodeGroupe, Superviseur de chaque utilisateur. */
  async lister(): Promise<UtilisateurAffiche[]> {
    const lignes = [...(await this.utilisateurs.findAll())].sort((a, b) => comparer(a.Login, b.Login));
    return lignes.map(sansEmpreinte);
  }

  /** Ouverture de Création/Modification d'un utilisateur en modification : HLitRecherchePremier(Utilisateur, Login, P_Utilisateur). */
  async lire(login: string): Promise<UtilisateurAffiche> {
    return sansEmpreinte(await this.charger(login));
  }

  /** Créer. */
  async creer(saisie: SaisieUtilisateur): Promise<UtilisateurAffiche> {
    const motDePasse = saisie.motDePasse ?? '';
    verifierChamps({ login: saisie.Login, motDePasse, confirmation: saisie.confirmation ?? '', codeGroupe: saisie.CodeGroupe });
    await this.chargerGroupe(saisie.CodeGroupe);
    verifierLoginLibre((await this.utilisateurs.findOne(saisie.Login)) !== undefined);
    const cree = await this.utilisateurs.create({ ...this.fiche(saisie), Empreinte: await this.empreintes.calculer(motDePasse) });
    return sansEmpreinte(cree);
  }

  /** Modifier (Login (nom d'utilisateur) grisé : le login ne change pas). */
  async modifier(saisie: SaisieUtilisateur): Promise<UtilisateurAffiche> {
    await this.charger(saisie.Login);
    verifierChamps({
      login: saisie.Login,
      motDePasse: saisie.motDePasse ?? '',
      confirmation: saisie.confirmation ?? '',
      codeGroupe: saisie.CodeGroupe,
    });
    await this.chargerGroupe(saisie.CodeGroupe);
    const modifications: Partial<Utilisateur> = this.fiche(saisie);
    if (saisie.motDePasse !== undefined) modifications.Empreinte = await this.empreintes.calculer(saisie.motDePasse);
    const enregistre = await this.enregistrer(saisie.Login, modifications);
    verifierModificationEnregistree(enregistre !== undefined);
    return sansEmpreinte(enregistre as Utilisateur);
  }

  /** Supprimer l'utilisateur : Dialogue de confirmation, C_Utilisateur::Charger, util:supprimer. */
  async supprimer(login: string, confirme: boolean): Promise<void> {
    // si TABLE_Utilisateurs.Utilisateur..Valeur <> "" : sans utilisateur choisi, rien ne se passe.
    if (login === '') return;
    exigerConfirmation(confirme, QUESTION_SUPPRESSION_UTILISATEUR);
    await this.charger(login);
    // [COM-R313]
    verifierUtilisateurNonConnecte(await this.sessions.estConnecte(login));
    await this.utilisateurs.remove(login);
  }

  private fiche(saisie: SaisieUtilisateur): Omit<Utilisateur, 'Empreinte'> {
    return {
      Login: saisie.Login,
      Nom: saisie.Nom,
      Prenom: saisie.Prenom,
      CodeGroupe: saisie.CodeGroupe,
      Superviseur: saisie.Superviseur,
    };
  }

  private async charger(login: string): Promise<Utilisateur> {
    const utilisateur = await this.utilisateurs.findOne(login);
    if (!utilisateur) throw new BusinessError('not_found', messageUtilisateurIntrouvable(login));
    return utilisateur;
  }

  /** C_Groupe::Charger(Groupe d'utilisateurs) <> Null. */
  private async chargerGroupe(codeGroupe: string): Promise<void> {
    if ((await this.groupes.findOne(codeGroupe)) === undefined) {
      throw new BusinessError('not_found', messageGroupeIntrouvable(codeGroupe));
    }
  }

  /** EnregistreModifications : undefined si la base refuse la modification (refus de saisie). */
  private async enregistrer(login: string, modifications: Partial<Utilisateur>): Promise<Utilisateur | undefined> {
    try {
      return await this.utilisateurs.update(login, modifications);
    } catch (erreur) {
      if (erreur instanceof BusinessError && erreur.category === 'invalid') return undefined;
      throw erreur;
    }
  }
}
