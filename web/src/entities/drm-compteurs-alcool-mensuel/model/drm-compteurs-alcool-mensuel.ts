/** Table d'origine DRM_COMPTEURS_ALCOOL_MENSUEL : une ligne, telle que l'API la renvoie (/drm_compteurs_alcool_mensuel). */
export interface DrmCompteursAlcoolMensuel {
  id?: number;
  IDSITES_DISTILLERIES?: number;
  IDCOMPTEURS_ALCOOL?: number;
  NUM_COMPTEUR?: string;
  AAAAMM?: string;
  INDEX_VOLUME?: number;
  INDEX_ALCOOL?: number;
}
