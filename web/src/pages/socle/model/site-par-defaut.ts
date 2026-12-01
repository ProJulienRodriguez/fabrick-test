/*
 * Liste « Site par défaut » de l'écran principal : traduction de la procédure locale
 * `Affiche_ParamAff_Accueil` (docs/origine/fen_principale.md, l. 400-421). Fonction pure : les sites et
 * la valeur du paramètre sont reçus en paramètre.
 */

/** Famille et clé du paramètre « Site de distillerie par défaut » (`Ajoute_Parametre`, docs/origine/procedures-10.md l. 1504). */
export const FAMILLE_SITE_DEFAUT = 'Dossier[Préférences]';
export const CLEF_SITE_DEFAUT = 'SiteDefaut';

/**
 * Libellé de la première entrée (`variables.sTous`, lien 0).
 * Déduction : la valeur de `variables.sTous` n'est pas dans les sources ; la définition du paramètre
 * affiche la valeur 0 sous le libellé « Tous » (« Tous(0) », docs/origine/procedures-10.md l. 1504).
 * À reprendre : confirmer le texte de `variables.sTous` (module Variables, absent des documents).
 */
export const LIBELLE_TOUS = 'Tous';

/** Ce que la liste lit d'un site (ligne de la ressource des sites de distillerie). */
export interface SiteLu {
  IDSITES_DISTILLERIES?: number;
  LIBELLE?: string;
}

/** Une entrée de la liste : la valeur mémorisée (identifiant du site, 0 pour « Tous ») et son libellé. */
export interface OptionSite {
  valeur: string;
  libelle: string;
}

export interface ListeSites {
  options: OptionSite[];
  /** Valeur de l'entrée sélectionnée. */
  selection: string;
}

/**
 * Règle d'origine (Affiche_ParamAff_Accueil) :
 * - première entrée « Tous » (lien 0) ;
 * - si le paramètre SiteDefaut <> 0 : ajout du seul site de cet identifiant s'il est trouvé, puis
 *   sélection de la dernière entrée (ce site, ou « Tous » s'il est introuvable) ;
 * - sinon : ajout de tous les sites, par libellé, puis sélection de la première entrée (« Tous »).
 * La valeur du paramètre est convertie en entier comme l'affectation d'origine (illisible ou vide : 0).
 */
export function listeSitesParDefaut(sites: readonly SiteLu[], parametreSiteDefaut: string): ListeSites {
  const tous: OptionSite = { valeur: '0', libelle: LIBELLE_TOUS };
  const lu = Number.parseInt(parametreSiteDefaut, 10);
  const idDefaut = Number.isNaN(lu) ? 0 : lu;
  if (idDefaut !== 0) {
    const site = sites.find((s) => s.IDSITES_DISTILLERIES === idDefaut);
    const options = site ? [tous, { valeur: String(idDefaut), libelle: site.LIBELLE ?? '' }] : [tous];
    return { options, selection: options[options.length - 1].valeur };
  }
  const parLibelle = [...sites].sort((a, b) => (a.LIBELLE ?? '').localeCompare(b.LIBELLE ?? '', 'fr'));
  const options = [tous, ...parLibelle.map((s) => ({ valeur: String(s.IDSITES_DISTILLERIES ?? ''), libelle: s.LIBELLE ?? '' }))];
  return { options, selection: tous.valeur };
}
