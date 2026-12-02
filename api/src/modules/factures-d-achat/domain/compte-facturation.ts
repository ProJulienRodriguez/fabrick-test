/*
 * Comptes et bannettes de facturation électronique (tables DF_COMPTE et DF_BANNETTE de Composant_DematFacture).
 * Colonnes : celles que lisent et écrivent Liste de comptes et Compte (fiche) (docs/origine) ; la structure
 * complète des tables n'est pas fournie (analyse du composant absente, decisions-architecture.md l. 176).
 */

/** Ligne de DF_COMPTE, sans le secret : il est rangé au coffre (CoffrePort), jamais renvoyé par l'API. */
export interface CompteFacturation {
  IDDF_COMPTE?: number | string;
  Nom?: string;
  Identifiant?: string;
  IP_publique?: string;
}

/** Fiche d'un compte : la ligne, sa version (DEC-26) et l'indication qu'un secret est rangé. */
export interface FicheCompteFacturation extends CompteFacturation {
  readonly version: string;
  readonly secretRenseigne: boolean;
}

/** Ligne de DF_BANNETTE (Table_Bannettte de Liste de comptes). */
export interface BannetteLocale {
  IDDF_BANNETTE?: number | string;
  Nom?: string;
  UUID?: string;
  Type?: number;
}
