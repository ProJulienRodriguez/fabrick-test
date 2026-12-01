/*
 * Modèle de la liste des apporteurs (page `#/liste-des-apporteurs`) : lignes de la requête d'origine
 * Req_Table_APPORTEURS reconstituées depuis les ressources de référence, filtre « Actif » (RAD_AFFICHE)
 * et recherche de la barre d'outils. Fonctions pures, sans accès aux données.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import type { Courtiers } from '../../../entities/courtiers';
import type { Depots } from '../../../entities/depots';
import type { DistillerieApporteuse } from '../../../entities/distillerie-apporteuse';
import type { ModeReglement } from '../../../entities/mode-reglement';
import type { RacineComptable } from '../../../entities/racine-comptable';
import type { Secteur } from '../../../entities/secteur';
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import type { Transporteurs } from '../../../entities/transporteurs';
import type { TypeApporteur } from '../../../entities/type-apporteur';
import type { VitiCommunes } from '../../../entities/viti-communes';

/** Valeurs du sélecteur « Actif » de l'origine (Sel_Actif) : 1 actifs, 2 inactifs, 3 tous. */
export type FiltreActif = 1 | 2 | 3;

export const FILTRES_ACTIF: ReadonlyArray<{ valeur: FiltreActif; libelle: string }> = [
  { valeur: 1, libelle: 'Actifs' },
  { valeur: 2, libelle: 'Inactifs' },
  { valeur: 3, libelle: 'Tous' },
];

/** Tables jointes par la requête de la liste (libellés et codes affichés). */
export interface ReferencesApporteurs {
  sites: SitesDistilleries[];
  distilleries: DistillerieApporteuse[];
  types: TypeApporteur[];
  communes: VitiCommunes[];
  secteurs: Secteur[];
  racines: RacineComptable[];
  transporteurs: Transporteurs[];
  modes: ModeReglement[];
  depots: Depots[];
  courtiers: Courtiers[];
}

export const REFERENCES_APPORTEURS_VIDES: ReferencesApporteurs = {
  sites: [],
  distilleries: [],
  types: [],
  communes: [],
  secteurs: [],
  racines: [],
  transporteurs: [],
  modes: [],
  depots: [],
  courtiers: [],
};

/** Une ligne de la liste : l'apporteur et les colonnes jointes de Req_Table_APPORTEURS. */
export interface LigneListeApporteur {
  id: number;
  apporteur: Apporteurs;
  codeSite: string;
  libelleSite: string;
  codeDistillerie: string;
  libelleDistillerie: string;
  codeGroupement: string;
  codeType: string;
  libelleType: string;
  codeCommune: string;
  codeSecteur: string;
  libelleSecteur: string;
  codeRacine: string;
  libelleRacine: string;
  transporteur: string;
  codeMode: string;
  libelleMode: string;
  depot: string;
  courtier: string;
}

export function texte(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

function trouver<T>(liste: readonly T[], cle: keyof T, id: number | undefined): T | undefined {
  if (id === undefined || id === null) return undefined;
  return liste.find((element) => element[cle] === id);
}

/** Ligne de la liste : l'apporteur et ses libellés joints (sites, distillerie, type, commune, secteur…). */
export function construireLigneApporteur(apporteur: Apporteurs, tous: readonly Apporteurs[], refs: ReferencesApporteurs): LigneListeApporteur {
  const site = trouver(refs.sites, 'IDSITES_DISTILLERIES', apporteur.IDSITES_DISTILLERIES);
  const distillerie = trouver(refs.distilleries, 'IDDISTILLERIE_APPORTEUSE', apporteur.IDDISTILLERIE_APPORTEUSE);
  const type = trouver(refs.types, 'IDTYPE_APPORTEUR', apporteur.IDTYPE_APPORTEUR);
  const secteur = trouver(refs.secteurs, 'IDSECTEUR', apporteur.IDSECTEUR);
  const racine = trouver(refs.racines, 'IDRACINE_COMPTABLE', apporteur.IDRACINE_COMPTABLE);
  const mode = trouver(refs.modes, 'IDMODE_REGLEMENT', apporteur.IDMODE_REGLEMENT);
  return {
    id: apporteur.IDAPPORTEURS ?? 0,
    apporteur,
    codeSite: texte(site?.CODE_SITE),
    libelleSite: texte(site?.LIBELLE),
    codeDistillerie: texte(distillerie?.CODE),
    libelleDistillerie: texte(distillerie?.LIBELLE),
    codeGroupement: texte(trouver(tous, 'IDAPPORTEURS', apporteur.IDAPPORTEURS_GROUPEMENT)?.CODE_APPORTEUR),
    codeType: texte(type?.CODE),
    libelleType: texte(type?.LIBELLE),
    codeCommune: texte(trouver(refs.communes, 'IDVITI_COMMUNES', apporteur.IDVITI_COMMUNES)?.CODE),
    codeSecteur: texte(secteur?.CODE),
    libelleSecteur: texte(secteur?.LIBELLE),
    codeRacine: texte(racine?.CODE),
    libelleRacine: texte(racine?.LIBELLE),
    transporteur: texte(trouver(refs.transporteurs, 'IDTRANSPORTEURS', apporteur.IDTRANSPORTEURS)?.RAISON_SOCIALE),
    codeMode: texte(mode?.CODE),
    libelleMode: texte(mode?.LIBELLE),
    depot: texte(trouver(refs.depots, 'IDDEPOTS', apporteur.IDDEPOTS)?.LIBELLE),
    courtier: texte(trouver(refs.courtiers, 'IDCOURTIERS', apporteur.IDCOURTIERS)?.RAISON_SOCIALE),
  };
}

/**
 * Origine (Liste des apporteurs.RAD_AFFICHE) : `Sel_Actif=1` → `PEST_INACTIF=0` (apporteurs actifs),
 * `Sel_Actif=2` → `PEST_INACTIF=1` (inactifs) ; toute autre valeur : pas de filtre (tous).
 */
export function retenuParFiltreActif(apporteur: Apporteurs, filtre: FiltreActif): boolean {
  if (filtre === 1) return apporteur.EST_INACTIF !== true;
  if (filtre === 2) return apporteur.EST_INACTIF === true;
  return true;
}

/** Recherche de la barre d'outils (ajout de la maquette) : code, raison sociale, nom ou prénom. */
export function correspondARecherche(ligne: LigneListeApporteur, recherche: string): boolean {
  const cherche = recherche.trim().toLowerCase();
  if (cherche === '') return true;
  const a = ligne.apporteur;
  return [a.CODE_APPORTEUR, a.RAISON_SOCIALE, a.NOM, a.PRENOM].some((valeur) => texte(valeur).toLowerCase().includes(cherche));
}

/** Tri de la maquette : code apporteur croissant (`aria-sort="ascending"` sur la première colonne). */
export function parCodeCroissant(a: LigneListeApporteur, b: LigneListeApporteur): number {
  return texte(a.apporteur.CODE_APPORTEUR).localeCompare(texte(b.apporteur.CODE_APPORTEUR), 'fr');
}

/** Initiales de l'avatar : raison sociale (deux premiers mots), à défaut nom et prénom. */
export function initialesApporteur(apporteur: Apporteurs): string {
  const mots = texte(apporteur.RAISON_SOCIALE).split(/\s+/).filter((mot) => mot !== '');
  if (mots.length > 0) return mots.slice(0, 2).map((mot) => mot.charAt(0)).join('').toUpperCase();
  return `${texte(apporteur.NOM).charAt(0)}${texte(apporteur.PRENOM).charAt(0)}`.toUpperCase();
}

/** Origine (Ouvre_Fiche) : seuil à partir duquel la question de sélection nombreuse est posée (`>= 1000`). */
export const SEUIL_LIGNES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [APP2-R14] (Liste des apporteurs › Ouvre_Fiche) 1 000 lignes sélectionnées ou plus → question
 * « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement
 * longue. » ; en dessous, aucune question (rend null). Le nombre est déjà formaté.
 */
export function questionSelectionNombreuse(nombre: number, nombreFormate: string): string | null {
  if (nombre < SEUIL_LIGNES_NOMBREUSES) return null;
  return `Vous avez demandé à passer en modification sur ${nombreFormate} fiche(s). Cette opération peut être relativement longue.`;
}

/** « 1 apporteur », « 312 apporteurs » (le nombre est déjà formaté). */
export function libelleNombreApporteurs(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} ${nombre > 1 ? 'apporteurs' : 'apporteur'}`;
}
