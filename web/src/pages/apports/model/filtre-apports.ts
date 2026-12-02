/**
 * Filtre des apports (page `#/filtre-apports`) : traduction de la classe de filtre du récapitulatif des apports
 * (docs/origine/procedures.md, `RAZ_Filtre`, `bTypeMLV`, `bIdProduit`, `bIdTypeApporteur`, `AjoutertypeMLV`,
 * `bFiltreActif`) et des procédures de la page (docs/origine/fenpopup_filtreapports.md, `Gerer_MLV`,
 * `afficher_Filtre`, `Valider_Filtre`, `Cocher_Produits`, initialisation de la table des produits).
 * Aucune de ces règles ne porte d'identifiant d'origine.
 */

/**
 * Lettres de `PRODUITS.TypeMLV` par famille de produits.
 * Déduction : M, L, V, S, F sont les seules valeurs admises (CONTRAT-LOT.md, création d'apports) et M, S sont les
 * apports solides (CONTRAT-LOT.md l. 32 ; procedures.md l. 183 : Marcs et Autres solides). La correspondance de L, V
 * et F aux constantes d'origine reste une question ouverte du lot L1 (DECISIONS.md l. 941) : à reprendre à sa réponse.
 */
export const TYPE_MARCS = 'M';
export const TYPE_LIES = 'L';
export const TYPE_VINS = 'V';
export const TYPE_AUTRES_SOLIDES = 'S';
export const TYPE_AUTRES_FLUIDES = 'F';

/** Apports fictifs : 1 tous les apports (valeur de RAZ_Filtre), 2 et 3 les deux autres choix. */
export type ChoixFictif = 1 | 2 | 3;

/** Filtre transmis entre la page et ses appelants (classe de filtre du récapitulatif des apports). */
export interface FiltreApports {
  idSiteApport: number;
  idSiteApporteur: number;
  /** « AAAA-MM-JJ » ou vide. */
  dateDebut: string;
  dateFin: string;
  flagFictif: ChoixFictif;
  typesMLV: string[];
  idProduits: number[];
  idTypesApporteur: number[];
  idTypesApport: number[];
  idApporteurs: number[];
}

/** Interrupteurs des familles de produits et « Tous M/L/V » (grisé quand il est imposé). */
export interface Interrupteurs {
  marcs: boolean;
  lies: boolean;
  vins: boolean;
  fluides: boolean;
  solides: boolean;
  tous: boolean;
  tousGrise: boolean;
}

/** RAZ_Filtre : site d'apport = site par défaut, tout le reste vidé, apports fictifs = 1. */
export function filtreVide(siteDefaut = 0): FiltreApports {
  return {
    idSiteApport: siteDefaut,
    idSiteApporteur: 0,
    dateDebut: '',
    dateFin: '',
    flagFictif: 1,
    typesMLV: [],
    idProduits: [],
    idTypesApporteur: [],
    idTypesApport: [],
    idApporteurs: [],
  };
}

/**
 * Gerer_MLV : sans « Tous » forcé, « Tous » vaut vrai quand 0 ou 5 familles sont cochées. « Tous » vrai : coché,
 * grisé, les cinq familles décochées ; sinon « Tous » décoché et actif.
 */
export function gererMLV(inter: Interrupteurs, forcerTous = false): Interrupteurs {
  const coches = [inter.marcs, inter.lies, inter.vins, inter.fluides, inter.solides].filter(Boolean).length;
  const tous = forcerTous || coches === 0 || coches === 5;
  if (tous) {
    return { marcs: false, lies: false, vins: false, fluides: false, solides: false, tous: true, tousGrise: true };
  }
  return { ...inter, tous: false, tousGrise: false };
}

/** afficher_Filtre : interrupteurs tirés du filtre (bTypeMLV), puis Gerer_MLV. */
export function interrupteursDuFiltre(filtre: FiltreApports): Interrupteurs {
  const a = (type: string) => filtre.typesMLV.includes(type);
  return gererMLV({
    marcs: a(TYPE_MARCS),
    lies: a(TYPE_LIES),
    vins: a(TYPE_VINS),
    solides: a(TYPE_AUTRES_SOLIDES),
    fluides: a(TYPE_AUTRES_FLUIDES),
    tous: false,
    tousGrise: false,
  });
}

/**
 * Initialisation de la table des produits : sans « Tous », seules les familles cochées ; `null` : aucun filtre.
 * À reprendre : le filtre d'origine sur la catégorie « matière première » (`P_ID_CATEGORIE_PRODUIT`) : sa valeur est
 * inconnue et la catégorie n'est pas une colonne de PRODUITS renvoyée par l'API.
 */
export function typesRetenus(inter: Interrupteurs): string[] | null {
  if (inter.tous) return null;
  const familles: Array<[boolean, string]> = [
    [inter.marcs, TYPE_MARCS],
    [inter.lies, TYPE_LIES],
    [inter.vins, TYPE_VINS],
    [inter.fluides, TYPE_AUTRES_FLUIDES],
    [inter.solides, TYPE_AUTRES_SOLIDES],
  ];
  return familles.filter(([coche]) => coche).map(([, type]) => type);
}

/** Produits affichés dans la table d'après les interrupteurs. */
export function produitsAffiches<T extends { TypeMLV?: string }>(produits: readonly T[], inter: Interrupteurs): T[] {
  const types = typesRetenus(inter);
  if (types === null) return [...produits];
  return produits.filter((produit) => types.includes(produit.TypeMLV ?? ''));
}

/** Saisie de la page au moment de « Valider le filtre ». */
export interface SaisieFiltre {
  idSiteApport: number;
  idSiteApporteur: number;
  dateDebut: string;
  dateFin: string;
  flagFictif: ChoixFictif;
  inter: Interrupteurs;
  /** Produits cochés parmi ceux affichés dans la table. */
  idProduitsCoches: readonly number[];
  idTypesApporteurCoches: readonly number[];
  idTypesApport: readonly number[];
  idApporteurs: readonly number[];
}

/** AjoutertypeMLV : ajoute le type s'il est présent, sans doublon. */
function ajouterTypeMLV(types: string[], type: string, present: boolean): string[] {
  return present && !types.includes(type) ? [...types, type] : types;
}

/**
 * Valider_Filtre : part d'un filtre vidé (RAZ_Filtre) ; site d'apport imposé par le site par défaut s'il est > 0,
 * sinon celui de la liste ; familles dans l'ordre d'origine (marcs, lies, vins, autres solides, autres fluides).
 */
export function validerFiltre(saisie: SaisieFiltre, siteDefaut = 0): FiltreApports {
  const filtre = filtreVide(siteDefaut);
  let types: string[] = [];
  types = ajouterTypeMLV(types, TYPE_MARCS, saisie.inter.marcs);
  types = ajouterTypeMLV(types, TYPE_LIES, saisie.inter.lies);
  types = ajouterTypeMLV(types, TYPE_VINS, saisie.inter.vins);
  types = ajouterTypeMLV(types, TYPE_AUTRES_SOLIDES, saisie.inter.solides);
  types = ajouterTypeMLV(types, TYPE_AUTRES_FLUIDES, saisie.inter.fluides);
  return {
    ...filtre,
    idSiteApport: siteDefaut > 0 ? siteDefaut : saisie.idSiteApport,
    idSiteApporteur: saisie.idSiteApporteur,
    dateDebut: saisie.dateDebut,
    dateFin: saisie.dateFin,
    flagFictif: saisie.flagFictif,
    typesMLV: types,
    idProduits: [...saisie.idProduitsCoches],
    idTypesApporteur: [...saisie.idTypesApporteurCoches],
    idTypesApport: [...saisie.idTypesApport],
    idApporteurs: [...saisie.idApporteurs],
  };
}

const DATE_ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

/** DateValide : date « AAAA-MM-JJ » réelle (mois 1 à 12, jour existant dans le mois). */
function dateValide(valeur: string): boolean {
  const morceaux = DATE_ISO.exec(valeur);
  if (!morceaux) return false;
  const annee = Number(morceaux[1]);
  const mois = Number(morceaux[2]);
  const jour = Number(morceaux[3]);
  if (mois < 1 || mois > 12 || jour < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const jours = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return jour <= jours[mois - 1];
}

/**
 * bFiltreActif, recopié tel quel (la condition « site d'apport > 0 » y figure deux fois, la seconde sans condition
 * sur le site par défaut : signalé, non corrigé).
 */
export function filtreActif(filtre: FiltreApports, siteDefaut = 0): boolean {
  return (
    (siteDefaut <= 0 && filtre.idSiteApport > 0) ||
    filtre.idSiteApporteur > 0 ||
    filtre.flagFictif > 1 ||
    filtre.idSiteApport > 0 ||
    filtre.idProduits.length > 0 ||
    filtre.idTypesApporteur.length > 0 ||
    filtre.idApporteurs.length > 0 ||
    filtre.typesMLV.length > 0 ||
    filtre.idTypesApport.length > 0 ||
    dateValide(filtre.dateDebut) ||
    dateValide(filtre.dateFin)
  );
}

/** GererAffichage_Radio : 1 (« Tous ») sans sélection, 2 (« Dans la sélection ») sinon. */
export function choixSelection(identifiants: readonly number[]): '1' | '2' {
  return identifiants.length === 0 ? '1' : '2';
}

/** Lignes par page d'une table de la page (au plus 50). */
export const LIGNES_PAR_PAGE = 50;

/** Tranche de lignes de la page `page` (à partir de 0), bornée au nombre de pages. */
export function tranche<T>(lignes: readonly T[], page: number): { lignes: T[]; debut: number; fin: number; page: number } {
  const derniere = Math.max(0, Math.ceil(lignes.length / LIGNES_PAR_PAGE) - 1);
  const courante = Math.min(Math.max(0, page), derniere);
  const debut = courante * LIGNES_PAR_PAGE;
  const fin = Math.min(lignes.length, debut + LIGNES_PAR_PAGE);
  return { lignes: lignes.slice(debut, fin), debut: lignes.length === 0 ? 0 : debut + 1, fin, page: courante };
}

/**
 * Filtre échangé avec les pages appelantes (liste et récapitulatif des apports) : à l'origine, l'appelant passe son
 * filtre à l'ouverture et le reçoit modifié quand la fenêtre se ferme en validant (`Ferme(MaFenêtre, vrai)`).
 */
let filtreValide: FiltreApports | null = null;

/** Filtre posé par « Valider le filtre » (et par un appelant avant d'ouvrir la page). */
export function transmettreFiltreApports(filtre: FiltreApports): void {
  filtreValide = filtre;
}

/** Dernier filtre transmis, ou `null`. */
export function filtreApportsRecu(): FiltreApports | null {
  return filtreValide;
}

/**
 * Saisie gardée le temps d'aller choisir les types d'apport dans leur liste, reprise au retour puis oubliée (lue
 * sans effet de bord : l'initialisation de l'état d'une page peut être appelée deux fois).
 */
let brouillon: FiltreApports | null = null;

export function garderBrouillon(filtre: FiltreApports): void {
  brouillon = filtre;
}

export function brouillonEnCours(): FiltreApports | null {
  return brouillon;
}

export function oublierBrouillon(): void {
  brouillon = null;
}

/**
 * À reprendre : le site par défaut du poste (`nIDSITES_DISTILLERIES_Defaut`) est calculé par la page d'accueil
 * (pages/socle), une autre slice que cette page ne peut pas importer : 0 (aucun site imposé) en attendant qu'il soit
 * exposé par le socle.
 */
export function siteParDefaut(): number {
  return 0;
}

/** afficher_Filtre : saisie de la page tirée du filtre (site imposé par le site par défaut s'il est > 0). */
export function saisieDuFiltre(filtre: FiltreApports, siteDefaut = 0): SaisieFiltre {
  return {
    idSiteApport: siteDefaut > 0 ? siteDefaut : filtre.idSiteApport,
    idSiteApporteur: filtre.idSiteApporteur,
    dateDebut: filtre.dateDebut,
    dateFin: filtre.dateFin,
    flagFictif: filtre.flagFictif,
    inter: interrupteursDuFiltre(filtre),
    idProduitsCoches: [...filtre.idProduits],
    idTypesApporteurCoches: [...filtre.idTypesApporteur],
    idTypesApport: [...filtre.idTypesApport],
    idApporteurs: [...filtre.idApporteurs],
  };
}
