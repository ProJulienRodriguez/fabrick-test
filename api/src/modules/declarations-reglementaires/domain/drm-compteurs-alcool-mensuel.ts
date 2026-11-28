/** Table d'origine DRM_COMPTEURS_ALCOOL_MENSUEL : une ligne. Chemin d'API /drm_compteurs_alcool_mensuel (openapi.json). */
export interface DrmCompteursAlcoolMensuel {
  /** Identifiant technique (la table d'origine n'a pas de clé). */
  id?: number;
  IDSITES_DISTILLERIES?: number;
  IDCOMPTEURS_ALCOOL?: number;
  NUM_COMPTEUR?: string;
  AAAAMM?: string;
  INDEX_VOLUME?: number;
  INDEX_ALCOOL?: number;
}
