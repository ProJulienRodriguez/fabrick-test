/*
 * Liste des stocks de produit (modèle de liste Modele_Table_Mere) : jointure des lignes de STOCKS_PRODUITS avec leurs
 * libellés, tri, filtres par site apporteur et sous-entrepositaire, pagination (docs/origine/table_stocks_produits.md).
 * Les messages et les contrôles de sélection sont ceux, identiques, des compteurs alcooliques (même modèle d'origine).
 */
import type { Produits } from '../../../entities/produits';
import type { ProduitsDouanes } from '../../../entities/produits-douanes';
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import type { SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import type { StocksProduits } from '../../../entities/stocks-produits';
import type { UnitesStockages } from '../../../entities/unites-stockages';
import { AUCUNE_LIGNE_COMPTEUR, QUESTION_SUPPRESSION_COMPTEUR, SUPPRESSION_REFUSEE_COMPTEUR, aucunCompteurChoisi, basculerCompteur } from './compteurs-alcool';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeStock = 'Création' | 'Modif' | 'Visu';

export const AUCUNE_LIGNE_STOCK = AUCUNE_LIGNE_COMPTEUR;
export const QUESTION_SUPPRESSION_STOCK = QUESTION_SUPPRESSION_COMPTEUR;
export const SUPPRESSION_REFUSEE_STOCK = SUPPRESSION_REFUSEE_COMPTEUR;
export const aucunStockChoisi = aucunCompteurChoisi;
export const basculerStock = basculerCompteur;

/** Nombre de lignes au plus par page de la liste. */
export const LIGNES_PAR_PAGE = 50;

/** Ligne de la liste : les colonnes de Req_Table_STOCKS_PRODUITS (docs/specs/table_stocks_produits.md). */
export interface LigneStock extends StocksProduits {
  CODE_SITE: string;
  LIBELLE_SITE: string;
  CODE_SOUS_ENTREPOSITAIRE: string;
  LIBELLE_SOUS_ENTREPOSITAIRES: string;
  CODE_PRODUIT: string;
  LIBELLE_PRODUITS: string;
  Libelle_UNITES_STOCKAGES_1: string;
  Libelle_UNITES_STOCKAGES_2: string;
  Libelle_PRODUIT_DOUANE: string;
  ID_CATEGORIE_PRODUIT?: number;
  RUPTURE: string;
}

/** Tables lues pour composer la liste. */
export interface TablesStocks {
  stocks: readonly StocksProduits[];
  produits: readonly Produits[];
  sites: readonly SitesDistilleries[];
  sousEntrepositaires: readonly SousEntrepositaires[];
  unites: readonly UnitesStockages[];
  produitsDouanes: readonly ProduitsDouanes[];
}

/** Identifiant d'une ligne de STOCKS_PRODUITS, s'il est connu. */
export function idStock(ligne: StocksProduits): number | undefined {
  return ligne.IDSTOCKS_PRODUITS === undefined || ligne.IDSTOCKS_PRODUITS === null ? undefined : Number(ligne.IDSTOCKS_PRODUITS);
}

function parIdentifiant<T>(lignes: readonly T[], id: (ligne: T) => number | undefined): Map<number, T> {
  const index = new Map<number, T>();
  for (const ligne of lignes) {
    const cle = id(ligne);
    if (cle !== undefined) index.set(Number(cle), ligne);
  }
  return index;
}

function cle(valeur: number | undefined): number {
  return valeur === undefined || valeur === null ? -1 : Number(valeur);
}

/**
 * Origine (Table, affichage d'une ligne) : `RUPTURE = LIBELLE_SITE + [" "] + LIBELLE_SOUS_ENTREPOSITAIRES` ; le
 * séparateur conditionnel ne s'ajoute qu'entre deux parties non vides.
 */
export function rupture(libelleSite: string, libelleSousEntrepositaire: string): string {
  return [libelleSite, libelleSousEntrepositaire].filter((partie) => partie !== '').join(' ');
}

/**
 * Jointure des stocks avec le site, le sous-entrepositaire, le produit, ses unités (IDUNITES_STOCKAGES_1 et _2) et son
 * produit douane (libellé et catégorie, DECISIONS-AUTRES-LOTS l. 369). Déduction : le SQL de Req_Table_STOCKS_PRODUITS
 * n'est pas dans les documents ; une ligne sans correspondance est gardée, avec des libellés vides.
 */
export function joindreStocks(tables: TablesStocks): LigneStock[] {
  const produits = parIdentifiant(tables.produits, (p) => p.IDPRODUITS);
  const sites = parIdentifiant(tables.sites, (s) => s.IDSITES_DISTILLERIES);
  const sousEnt = parIdentifiant(tables.sousEntrepositaires, (s) => s.IDSOUS_ENTREPOSITAIRES);
  const unites = parIdentifiant(tables.unites, (u) => u.IDUNITES_STOCKAGES);
  const douanes = parIdentifiant(tables.produitsDouanes, (d) => d.IDPRODUITS_DOUANES);
  return tables.stocks.map((stock) => {
    const produit = produits.get(cle(stock.IDPRODUITS));
    const site = sites.get(cle(stock.IDSITES_DISTILLERIES));
    const sousEntrepositaire = sousEnt.get(cle(stock.IDSOUS_ENTREPOSITAIRES));
    const douane = douanes.get(cle(produit?.IDPRODUITS_DOUANES));
    const libelleSite = site?.LIBELLE ?? '';
    const libelleSousEnt = sousEntrepositaire?.LIBELLE ?? '';
    return {
      ...stock,
      CODE_SITE: site?.CODE_SITE ?? '',
      LIBELLE_SITE: libelleSite,
      CODE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.CODE_SOUS_ENTREPOSITAIRE ?? '',
      LIBELLE_SOUS_ENTREPOSITAIRES: libelleSousEnt,
      CODE_PRODUIT: produit?.CODE_PRODUIT ?? '',
      LIBELLE_PRODUITS: produit?.LIBELLE ?? '',
      Libelle_UNITES_STOCKAGES_1: unites.get(cle(produit?.IDUNITES_STOCKAGES_1))?.LIBELLE ?? '',
      Libelle_UNITES_STOCKAGES_2: unites.get(cle(produit?.IDUNITES_STOCKAGES_2))?.LIBELLE ?? '',
      Libelle_PRODUIT_DOUANE: douane?.LIBELLE ?? '',
      ID_CATEGORIE_PRODUIT: douane?.ID_CATEGORIE_PRODUIT,
      RUPTURE: rupture(libelleSite, libelleSousEnt),
    };
  });
}

function comparerTexte(a: string, b: string): number {
  return a.localeCompare(b, 'fr', { sensitivity: 'base' });
}

/** Origine (RAD_AFFICHE) : `TableTrie(Table, RUPTURE, CODE_PRODUIT)`, croissant sur les deux colonnes ; sur une copie. */
export function trierStocks(lignes: readonly LigneStock[]): LigneStock[] {
  return [...lignes].sort((a, b) => comparerTexte(a.RUPTURE, b.RUPTURE) || comparerTexte(a.CODE_PRODUIT, b.CODE_PRODUIT));
}

/**
 * Origine (RAD_AFFICHE) : `si nIDSITES_DISTILLERIES>0` la requête est restreinte au site ; `si nIDSOUS_ENTREPOSITAIRES>0`
 * au sous-entrepositaire ; 0 (« <Tous> ») ne filtre pas.
 */
export function filtrerStocks(lignes: readonly LigneStock[], idSite: number, idSousEntrepositaire: number): LigneStock[] {
  return lignes.filter(
    (ligne) =>
      (idSite <= 0 || cle(ligne.IDSITES_DISTILLERIES) === idSite) &&
      (idSousEntrepositaire <= 0 || cle(ligne.IDSOUS_ENTREPOSITAIRES) === idSousEntrepositaire),
  );
}

/** Recherche de la barre d'outils (ajout de la maquette) : code ou libellé du produit, sans casse. */
export function rechercherStocks(lignes: readonly LigneStock[], texte: string): LigneStock[] {
  const cherche = texte.trim().toLocaleLowerCase('fr');
  if (cherche === '') return [...lignes];
  return lignes.filter((ligne) => `${ligne.CODE_PRODUIT} ${ligne.LIBELLE_PRODUITS}`.toLocaleLowerCase('fr').includes(cherche));
}

/** Option d'une liste de choix : identifiant et libellé. */
export interface OptionStock {
  valeur: number;
  libelle: string;
}

/** Origine (Charge_Combo_Sur_Table sur SITES_DISTILLERIES) : sites triés par LIBELLE. */
export function optionsSites(sites: readonly SitesDistilleries[]): OptionStock[] {
  const options = sites
    .filter((site) => site.IDSITES_DISTILLERIES !== undefined)
    .map((site) => ({ valeur: Number(site.IDSITES_DISTILLERIES), libelle: site.LIBELLE ?? '' }));
  return [...options].sort((a, b) => comparerTexte(a.libelle, b.libelle));
}

/**
 * Origine (Charge_Combo_Sous_Entrepositaire) : `si Site apporteur>0` seuls les sous-entrepositaires du site, sinon tous ;
 * triés par LIBELLE.
 */
export function optionsSousEntrepositaires(sousEntrepositaires: readonly SousEntrepositaires[], idSite: number): OptionStock[] {
  const options = sousEntrepositaires
    .filter((se) => se.IDSOUS_ENTREPOSITAIRES !== undefined && (idSite <= 0 || cle(se.IDSITES_DISTILLERIES) === idSite))
    .map((se) => ({ valeur: Number(se.IDSOUS_ENTREPOSITAIRES), libelle: se.LIBELLE ?? '' }));
  return [...options].sort((a, b) => comparerTexte(a.libelle, b.libelle));
}

/** Identifiants choisis, dans l'ordre de la table. */
export function stocksChoisisDansLOrdre(lignes: readonly LigneStock[], selection: readonly number[]): number[] {
  return lignes.map(idStock).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Page `numero` (à partir de 0) d'une liste, bornée : lignes et rang (à partir de 1) de la première et de la dernière. */
export interface PageStocks {
  lignes: LigneStock[];
  numero: number;
  debut: number;
  fin: number;
}

export function pageDe(lignes: readonly LigneStock[], numero: number, taille: number = LIGNES_PAR_PAGE): PageStocks {
  const derniere = Math.max(Math.ceil(lignes.length / taille) - 1, 0);
  const borne = Math.min(Math.max(numero, 0), derniere);
  const page = lignes.slice(borne * taille, (borne + 1) * taille);
  return { lignes: page, numero: borne, debut: page.length === 0 ? 0 : borne * taille + 1, fin: borne * taille + page.length };
}
