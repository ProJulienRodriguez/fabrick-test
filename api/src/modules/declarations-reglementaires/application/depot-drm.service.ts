import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { AutorisationPort } from '../../../core/securite/autorisation';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import { ClockPort } from '../../../core/time/clock';
import { ecrireParametre } from '../../socle/public/ecriture-parametre';
import {
  CLEF_DEPOT_DRM,
  type EtatDepotDrm,
  etatDepotDrm,
  exigerMotDePasse,
  FAMILLE_DEPOT_DRM,
  libelleMoisRegie,
  moisApresDevalidation,
  NIVEAU_DEVALIDATION,
  prochainMoisDrm,
  questionDevalidationDepot,
  questionValidationDepot,
  verifierAnneeDuDepot,
  verifierMoisDuDepot,
  verifierMoisNonFutur,
  verifierNiveauAccorde,
} from '../domain/rules/depot-drm';

/** Réponse de la lecture : état de Validation du dépôt de la DRM et mois de DRM proposé par Edition de la DRM. */
export interface LectureDepotDrm extends EtatDepotDrm {
  /** Mois proposé à l'ouverture de l'édition de la DRM (dernier dépôt + 1) ; vide sans dépôt. */
  prochainMoisDrm: string;
  /** Mois de régie actuel (RAD_VALIDE : gdate, le jour du serveur), comparé par [DR-R3] : « mois année ». */
  libelleMoisRegie: string;
}

export interface DemandeValidationDepot {
  /** Mois choisi par le calendrier (Calendrier, visible seulement à la première clôture), AAAAMM. */
  moisAValider?: string;
  confirme?: boolean;
}

/** Question [DR-R4] à poser avant la validation, pour le mois qui sera validé. */
export interface QuestionValidationDepot {
  moisAValider: string;
  question: string;
}

export interface DemandeDevalidationDepot {
  motDePasse?: string;
  confirme?: boolean;
}

/**
 * Validation du dépôt de la DRM (Validation du dépôt de la DRM). Le dernier mois validé est le paramètre « Dossier[Options] »
 * DRMDEPOTAAAAMM, lu et écrit par le port « paramètres » du socle (DEC-13) ; l'écriture applique les contrôles
 * [COM-R127] à [COM-R138] du socle (socle/public/ecriture-parametre.ts).
 *
 * Règles d'origine (docs/origine/fen_drmdepot.md) :
 * - [DR-R1] / [DR-R2] « Valider » : mois hors 1..12 ou année hors 1980..2100 → « Mois invalide » ;
 * - [DR-R3] « Valider » : mois à valider postérieur au mois du jour → « Mois de régie actuel … non autorisé ! » ;
 * - [DR-R4] « Valider » : confirmation « Confirmez-vous la validation du dépôt de DRM pour le mois de … ? » ;
 * - [DR-R5] / [COM-R6] « Dévalider » : Demande_Autorisation(3) → « Accès protégé niveau 3 refusé. » ;
 * - [DR-R6] / [DR-R7] « Dévalider » : mois validé hors bornes → « Mois invalide » ;
 * - [DR-R8] « Dévalider » : confirmation « Confirmez-vous la dévalidation du dépôt de DRM du mois de … ? ».
 */
@Injectable()
export class DepotDrmService {
  constructor(
    private readonly parametres: ParametresPort,
    private readonly autorisation: AutorisationPort,
    private readonly horloge: ClockPort,
  ) {}

  /** Ouverture de l'écran : Renvoi_DernierMoisValide, puis mois à valider (mois validé + 1). */
  async lire(): Promise<LectureDepotDrm> {
    const parametre = await this.parametres.lire(FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM);
    const aujourdHui = this.horloge.now();
    return {
      ...etatDepotDrm(parametre, aujourdHui),
      prochainMoisDrm: prochainMoisDrm(parametre),
      libelleMoisRegie: libelleMoisRegie(aujourdHui),
    };
  }

  /**
   * Contrôles de RAD_VALIDE avant la question (lecture seule, rien n'est écrit) : [DR-R1], [DR-R2], [DR-R3], puis la
   * question [DR-R4] que l'interface pose avant d'envoyer la validation confirmée.
   */
  async questionValidation(demande: Pick<DemandeValidationDepot, 'moisAValider'>): Promise<QuestionValidationDepot> {
    const moisAValider = await this.moisControle(demande.moisAValider);
    return { moisAValider, question: questionValidationDepot(moisAValider) };
  }

  /** « Valider (Entrée) » : RAD_VALIDE. Rend l'état relu après l'écriture. */
  async valider(demande: DemandeValidationDepot): Promise<LectureDepotDrm> {
    const moisAValider = await this.moisControle(demande.moisAValider);
    exigerConfirmation(demande.confirme === true, questionValidationDepot(moisAValider)); // [DR-R4]
    await ecrireParametre(this.parametres, FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM, moisAValider);
    return this.lire();
  }

  /** Mois à valider de RAD_VALIDE, contrôlé par [DR-R1], [DR-R2] et [DR-R3]. */
  private async moisControle(moisChoisi: string | undefined): Promise<string> {
    const etat = await this.lire();
    const choisi = (moisChoisi ?? '').trim();
    // Le mois ne change que par le calendrier, offert à la première clôture seulement (Calendrier..Visible).
    const moisAValider = etat.premiereCloture && choisi !== '' ? choisi : etat.moisAValider;
    verifierMoisDuDepot(moisAValider); // [DR-R1]
    verifierAnneeDuDepot(moisAValider); // [DR-R2]
    verifierMoisNonFutur(moisAValider, this.horloge.now()); // [DR-R3]
    return moisAValider;
  }

  /** « Dévalider » : Demande_Autorisation(3), puis RAD_DEVALIDE. Rend l'état relu (inchangé à la première clôture). */
  async devalider(demande: DemandeDevalidationDepot): Promise<LectureDepotDrm> {
    // [DR-R5] [COM-R6] Gestion_Niveau_Securite.Demande_Autorisation(3).
    exigerMotDePasse(demande.motDePasse);
    verifierNiveauAccorde(await this.autorisation.niveauAccorde(demande.motDePasse), NIVEAU_DEVALIDATION);
    const etat = await this.lire();
    // « si bPremiereCloture retour » : on ne déclôture pas s'il n'y a jamais eu de clôture.
    if (etat.premiereCloture) return etat;
    verifierMoisDuDepot(etat.dernierMoisValide); // [DR-R6]
    verifierAnneeDuDepot(etat.dernierMoisValide); // [DR-R7]
    exigerConfirmation(demande.confirme === true, questionDevalidationDepot(etat.dernierMoisValide)); // [DR-R8]
    await ecrireParametre(this.parametres, FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM, moisApresDevalidation(etat.dernierMoisValide));
    return this.lire();
  }
}
