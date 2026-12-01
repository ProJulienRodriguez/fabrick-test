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

/** Corps de `POST /drm_compteurs_alcool_mensuel/controler-drm` (CONTRAT-LOT.md) : mois et site saisis. */
export interface CorpsControleDrm {
  /** Année puis mois (« 202503 ») ; vide si non saisi ([COM-R273]). */
  AAAAMM: string;
  /** Site de distillerie choisi ; 0 si aucun ([COM-R274]). */
  IDSITES_DISTILLERIES: number;
}

/** Élément d'un feu de la DRM (Cl_DRM_ENTETE.Controle_DRM) : 1 = orange, 2 = rouge. */
export interface ElementFeuDrm {
  cle: string;
  niveau: number;
  message: string;
}

/** Réponse de `controler-drm` : éléments des feux et « Editer » actif (`generable` = aucun feu rouge). */
export interface ReponseControleDrm {
  elements: ElementFeuDrm[];
  generable: boolean;
}

/** Corps de `POST /drm_compteurs_alcool_mensuel/generer-drm` (CONTRAT-LOT.md, « Actualiser (F5) » et « Editer »). */
export interface CorpsGenererDrm extends CorpsControleDrm {
  /** 0 = aucun sous-entrepositaire. */
  IDSOUS_ENTREPOSITAIRES?: number;
  /** Ligne « Tous » de la liste des sous-entrepositaires. */
  tousSousEntrepositaires?: boolean;
  /** Présentation du tableau (Sel_Detaillee, 1 à 3). */
  typeDrm?: number;
  /** Format d'impression (Combo_format). */
  typeEtat?: number;
  masquerMatierePremiere?: boolean;
  masquerAlcool?: boolean;
  masquerProduitFini?: boolean;
}

/** Valeur numérique de l'API : nombre, ou texte décimal (DEC-33, précision NUMERIC(24,6) passée en chaîne). */
export type NombreApi = number | string;

/** Quantités d'une rubrique de la DRM : volume (ou poids), piquette et alcool pur. */
export interface QuantiteDrm {
  qte?: NombreApi;
  piquette?: NombreApi;
  alcoolPuissance?: NombreApi;
}

/** Rubriques de la DRM (colonnes de TableDRM), dans l'ordre du contrat. */
export type RubriqueDrm =
  | 'STOCK_DEBUT'
  | 'ACHAT'
  | 'APPORT'
  | 'MISE_EN_OEUVRE_ENTREE'
  | 'DIVERS_ENTREE'
  | 'ENTREE'
  | 'MISE_EN_OEUVRE_SORTIE'
  | 'DAA_DAEE_DAC_SORTIE'
  | 'DSA_SORTIE'
  | 'CF_SORTIE'
  | 'DEMIDROIT_SORTIE'
  | 'DIVERS_SORTIE'
  | 'SORTIE'
  | 'STOCK_FIN'
  | 'MANQUANT';

/** Ligne de la DRM renvoyée par `generer-drm` (une par produit douane). */
export interface LigneDrm {
  IDPRODUITS_DOUANES: number;
  IDFAMILLES_PRODUITS_DOUANES?: number;
  LIBELLE_PRODUITS_DOUANES?: string;
  /** Identifiant de catégorie : le code de tTab_CategorieProduit est inconnu (CONTRAT-LOT.md). */
  ID_CATEGORIE_PRODUIT?: number;
  LIBELLE_UNITE_1?: string;
  TypeMLV?: string;
  DRM_LiesVin_En_ALCP?: boolean;
  quantites: Partial<Record<RubriqueDrm, QuantiteDrm>>;
}

/** Base, tarif et total d'un droit de la DRM. */
export interface DroitDrm {
  base?: NombreApi;
  tarif?: NombreApi;
  total?: NombreApi;
}

/** Réponse de `generer-drm`. */
export interface ReponseGenererDrm {
  elements: ElementFeuDrm[];
  lignes: LigneDrm[];
  presenceManquant: boolean;
  droits?: Record<string, DroitDrm>;
  compteursActualises?: boolean;
  lignesOperationsActualisees?: number;
}

/** Réponse de `GET /drm_compteurs_alcool_mensuel/depot-drm` (état du dépôt de la DRM). */
export interface EtatDepotDrm {
  dernierMoisValide: string;
  premiereCloture: boolean;
  moisAValider: string;
  libelleMoisValide: string;
  libelleMoisAValider: string;
  /** Mois proposé à l'ouverture de l'édition de la DRM (dernier dépôt + 1 ; vide sans dépôt). */
  prochainMoisDrm: string;
}
