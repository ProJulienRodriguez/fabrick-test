import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { comparer } from '../../../core/persistence/lecture';
import type { DroitsGroupe, Groupe } from '../domain/groupe';
import {
  normaliserDroits,
  verifierGroupeSansUtilisateur,
  verifierMiseAJourGroupe,
  verifierNomGroupeLibre,
  verifierNomGroupeSaisi,
} from '../domain/rules/groupes';
import { GroupeRepository } from './ports/groupe.repository';
import { UtilisateurRepository } from './ports/utilisateur.repository';

/** Saisie d'un groupe : Nom du groupe d'utilisateurs (ou LISTE_MODIF_Groupe) et les trois interrupteurs de privilèges. */
export type SaisieGroupe = Groupe;

/** Message de la cible, absent de l'origine (l'origine ne fait rien si le groupe choisi n'existe plus). */
export function messageGroupeIntrouvable(codeGroupe: string): string {
  return `Groupe ${codeGroupe} introuvable`;
}

/**
 * Gestion des groupes d'utilisateurs (docs/origine/fen_gestiongroupes.md) : liste, « Créer », « Modifier », « Supprimer ».
 *
 * Règles d'origine :
 * - [COM-R312] Créer : nom déjà utilisé → refus (domain/rules/groupes.ts). Nom vide : hypothèse du référent (DEC-11).
 * - [COM-R311] Modifier : échec de HModifie → « Echec de la mise a jour du groupe d'utilisateur. »
 * - [COM-R309] Supprimer : utilisateurs associés au groupe → refus.
 * - VerifierEtatInterrupteurs : sans lecture, pas d'écriture ni de suppression (appliqué à la création et à la modification).
 * - À reprendre : « Modifier » lit aussi REQ_ListeUtilisateurGroupe et modifie des utilisateurs (spécification,
 *   « modification Utilisateur ») ; l'effet exact est dans C_Groupe:EnregistreModifications, source absente (DEC-11).
 * - À reprendre : gbGestionDroits (droits gérés par le composant) est une globale du composant, source absente
 *   (DEC-11) ; la cible gère les droits (DEC-18), donc les privilèges saisis sont toujours enregistrés (déduction).
 */
@Injectable()
export class GroupesService {
  constructor(
    private readonly groupes: GroupeRepository,
    private readonly utilisateurs: UtilisateurRepository,
  ) {}

  /** refreshListes : LISTE_MODIF_Groupe et LISTE_SUPPR_Groupe, dans l'ordre de la clé (HLitPremier). */
  async lister(): Promise<Groupe[]> {
    return [...(await this.groupes.findAll())].sort((a, b) => comparer(a.CodeGroupe, b.CodeGroupe));
  }

  /** Créer : InstGroupe:EnregistreNouveau(). */
  async creer(saisie: SaisieGroupe): Promise<Groupe> {
    verifierNomGroupeSaisi(saisie.CodeGroupe);
    // [COM-R312]
    verifierNomGroupeLibre(saisie.CodeGroupe, (await this.groupes.findOne(saisie.CodeGroupe)) !== undefined);
    return this.groupes.create({ CodeGroupe: saisie.CodeGroupe, ...normaliserDroits(saisie) });
  }

  /** Modifier : C_Groupe(LISTE_MODIF_Groupe, INT_MODIF_Droits[1..3]):EnregistreModifications. */
  async modifier(saisie: SaisieGroupe): Promise<Groupe> {
    if ((await this.groupes.findOne(saisie.CodeGroupe)) === undefined) {
      throw new BusinessError('not_found', messageGroupeIntrouvable(saisie.CodeGroupe));
    }
    const enregistre = await this.enregistrerDroits(saisie.CodeGroupe, normaliserDroits(saisie));
    // [COM-R311]
    verifierMiseAJourGroupe(saisie.CodeGroupe, true, enregistre !== undefined);
    return enregistre as Groupe;
  }

  /** BTN_Supprimer : C_Groupe(LISTE_SUPPR_Groupe, 0, 0, 0):Supprimer(), puis refreshListes. */
  async supprimer(codeGroupe: string): Promise<void> {
    if ((await this.groupes.findOne(codeGroupe)) === undefined) {
      throw new BusinessError('not_found', messageGroupeIntrouvable(codeGroupe));
    }
    // [COM-R309] HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe)
    const associes = await this.utilisateurs.findPage({ page: 1, taille: 1, filtres: { CodeGroupe: codeGroupe } });
    verifierGroupeSansUtilisateur(associes.total > 0);
    await this.groupes.remove(codeGroupe);
  }

  /** HModifie(Groupe) : undefined si la base refuse la modification (refus de saisie) ou si la ligne a disparu. */
  private async enregistrerDroits(codeGroupe: string, droits: DroitsGroupe): Promise<Groupe | undefined> {
    try {
      return await this.groupes.update(codeGroupe, droits);
    } catch (erreur) {
      if (erreur instanceof BusinessError && erreur.category === 'invalid') return undefined;
      throw erreur;
    }
  }
}
