/*
 * Liste des cuves (modèle Modele_Table_Mere) et Fiche cuve (modèle Modele_Fiche_Mere) : jointure avec les sites,
 * champs obligatoires, saisies et corps envoyé (docs/origine/table_cuves.md, docs/origine/fiche_cuves.md).
 * Les messages et les contrôles de sélection sont ceux, identiques, des compteurs alcooliques (mêmes modèles d'origine).
 */
import type { Cuves } from '../../../entities/cuves';
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import {
  AUCUNE_LIGNE_COMPTEUR,
  CHAMPS_OBLIGATOIRES_COMPTEUR,
  QUESTION_SUPPRESSION_COMPTEUR,
  SEUIL_COMPTEURS_NOMBREUX,
  SUPPRESSION_REFUSEE_COMPTEUR,
  aucunCompteurChoisi,
  basculerCompteur,
  demandeConfirmationCompteurs,
  questionCompteursNombreux,
  rangCompteur,
} from './compteurs-alcool';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeCuve = 'Création' | 'Modif' | 'Visu';

export const AUCUNE_LIGNE_CUVE = AUCUNE_LIGNE_COMPTEUR;
export const QUESTION_SUPPRESSION_CUVE = QUESTION_SUPPRESSION_COMPTEUR;
export const SUPPRESSION_REFUSEE_CUVE = SUPPRESSION_REFUSEE_COMPTEUR;
export const CHAMPS_OBLIGATOIRES_CUVE = CHAMPS_OBLIGATOIRES_COMPTEUR;
export const SEUIL_CUVES_NOMBREUSES = SEUIL_COMPTEURS_NOMBREUX;
export const aucuneCuveChoisie = aucunCompteurChoisi;
export const demandeConfirmationCuves = demandeConfirmationCompteurs;
export const questionCuvesNombreuses = questionCompteursNombreux;
export const basculerCuve = basculerCompteur;
export const rangCuve = rangCompteur;

/** Identifiant d'une ligne de CUVES, s'il est connu. */
export function idCuve(ligne: Cuves): number | undefined {
  return ligne.IDCUVES === undefined || ligne.IDCUVES === null ? undefined : Number(ligne.IDCUVES);
}

/** Ligne de la liste : la cuve et le libellé de son site (LIBELLE_SITES). */
export interface LigneCuve extends Cuves {
  LIBELLE_SITES?: string;
}

/** Jointure avec les sites (déduction : la requête d'origine n'est pas dans les documents). */
export function joindreSitesCuves(cuves: readonly Cuves[], sites: readonly SitesDistilleries[]): LigneCuve[] {
  const parId = new Map(sites.map((site) => [Number(site.IDSITES_DISTILLERIES), site]));
  return cuves.map((cuve) => ({ ...cuve, LIBELLE_SITES: parId.get(Number(cuve.IDSITES_DISTILLERIES))?.LIBELLE ?? '' }));
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas dans les documents). */
export function trierCuves<T extends Cuves>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => (idCuve(a) ?? 0) - (idCuve(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table. */
export function cuvesChoisiesDansLOrdre(lignes: readonly Cuves[], selection: readonly number[]): number[] {
  return lignes.map(idCuve).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Règle d'origine (Controle_Fiche_Local) : « * Code » et « * Site » sont obligatoires. */
export function champsCuveManquants(code: string, idSite: string): boolean {
  return code.trim() === '' || idSite.trim() === '';
}

/** Valeurs saisies dans la fiche. */
export interface SaisiesCuve {
  CODE: string;
  LIBELLE: string;
  IDSITES_DISTILLERIES: string;
  EST_INACTIF: boolean;
}

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Saisies de la fiche pour une ligne lue (ou vides en création). */
export function saisiesCuve(fiche: Cuves | undefined): SaisiesCuve {
  return {
    CODE: texteDe(fiche?.CODE),
    LIBELLE: texteDe(fiche?.LIBELLE),
    IDSITES_DISTILLERIES: texteDe(fiche?.IDSITES_DISTILLERIES),
    EST_INACTIF: fiche?.EST_INACTIF === true,
  };
}

/** Corps envoyé à l'API. */
export function corpsCuve(saisies: SaisiesCuve): Record<string, unknown> {
  return {
    CODE: saisies.CODE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    IDSITES_DISTILLERIES: Number(saisies.IDSITES_DISTILLERIES),
    EST_INACTIF: saisies.EST_INACTIF,
  };
}
