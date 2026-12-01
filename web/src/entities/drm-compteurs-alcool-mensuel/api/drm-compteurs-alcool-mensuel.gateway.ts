import { token } from '../../../shared/di';
import type {
  CorpsControleDrm,
  CorpsGenererDrm,
  DrmCompteursAlcoolMensuel,
  EtatDepotDrm,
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
}

export const drmCompteursAlcoolMensuelGateway = token<DrmCompteursAlcoolMensuelGateway>("drm-compteurs-alcool-mensuel");
