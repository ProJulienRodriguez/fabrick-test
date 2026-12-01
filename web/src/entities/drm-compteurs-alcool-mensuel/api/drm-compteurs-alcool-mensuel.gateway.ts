import { token } from '../../../shared/di';
import type {
  CorpsControleDrm,
  CorpsDevaliderDepotDrm,
  CorpsGenererDrm,
  CorpsValiderDepotDrm,
  DrmCompteursAlcoolMensuel,
  EtatDepotDrm,
  IssueDepotDrm,
  QuestionValidationDepotDrm,
  ReponseControleDrm,
  ReponseGenererDrm,
} from '../model/drm-compteurs-alcool-mensuel';

/** Port d'accès aux lignes de DRM_COMPTEURS_ALCOOL_MENSUEL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DrmCompteursAlcoolMensuelGateway {
  list(): Promise<DrmCompteursAlcoolMensuel[]>;
  create(input: Record<string, unknown>): Promise<DrmCompteursAlcoolMensuel>;
  update(id: string, input: Record<string, unknown>): Promise<DrmCompteursAlcoolMensuel>;
  remove(id: string): Promise<void>;
  /** Feux de l'édition de la DRM (controles_champs → Cl_DRM_ENTETE.Controle_DRM) : lecture calculée, rien n'est écrit. */
  controlerDrm(corps: CorpsControleDrm): Promise<ReponseControleDrm>;
  /** « Actualiser (F5) » et « Editer » (RAD_VALIDE → Cl_DRM_ENTETE.Genere_DRM) : refus 400 avec le message d'origine. */
  genererDrm(corps: CorpsGenererDrm): Promise<ReponseGenererDrm>;
  /** État du dépôt de la DRM (mois proposé à l'ouverture de l'édition). */
  lireDepotDrm(): Promise<EtatDepotDrm>;
  /**
   * « Valider (Entrée) », avant la question : contrôles [DR-R1] à [DR-R3] sans écriture (refus 400 avec le message
   * d'origine), puis question [DR-R4] à poser.
   */
  questionValidationDepotDrm(corps: Pick<CorpsValiderDepotDrm, 'moisAValider'>): Promise<QuestionValidationDepotDrm>;
  /** « Valider (Entrée) » de la validation du dépôt ([DR-R1] à [DR-R4]) : refus 400 avec le message d'origine. */
  validerDepotDrm(corps: CorpsValiderDepotDrm): Promise<IssueDepotDrm>;
  /** « Dévalider » ([DR-R5] à [DR-R8], [COM-R6]) : refus 400 avec le message d'origine. */
  devaliderDepotDrm(corps: CorpsDevaliderDepotDrm): Promise<IssueDepotDrm>;
}

export const drmCompteursAlcoolMensuelGateway = token<DrmCompteursAlcoolMensuelGateway>("drm-compteurs-alcool-mensuel");
