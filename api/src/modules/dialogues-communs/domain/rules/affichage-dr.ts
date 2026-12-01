import { comparer } from '../../../../core/persistence/lecture';
import type { Apporteurs } from '../apporteurs';
import type { DeclarationRecolte } from '../declaration-recolte';
import type { Sv8Volume } from '../sv8-volume';
import { poidsEstime, rendementHlHa } from './calculs-saisie';
import { somme, versEchelle, versTexte, type ValeurDecimale } from './decimal';
import { entier, memeIdentifiant } from './valeurs';

/*
 * ZI_DR_SV8.AFFICHE_DR (docs/origine/zi_dr_sv8.md l. 293-524) : lignes de la grille des déclarations de récolte.
 * Requête d'origine : APPORTEURS LEFT JOIN DECLARATION_RECOLTE ON IDAPPORTEURS [AND DECLARATION_RECOLTE.CAMPAGNE = c]
 * (la condition de campagne est ajoutée avant le WHERE : elle porte sur la jointure), WHERE IDAPPORTEURS = a si un
 * apporteur est reçu, sinon EST_INACTIF = 0, ORDER BY Raison_sociale ASC, Campagne DESC.
 * À reprendre : colonnes POIDSBONLIVRAISON (requête Req_BonLivraison_somme absente des documents, table BON_LIVRAISON
 * hors du lot) ; tri par colonnes choisi à l'écran (TableTrie) : il relève de l'interface.
 */

/** Filtre de la grille : apporteur reçu par CHARGE_DR_SV8 (0 = tous) et campagne choisie (0 = toutes). */
export interface FiltreSaisieEnMasse {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
}

/** Une ligne de la grille Table_Req_Table_DECLARATION_RECOLTE. */
export interface LigneDeclarationSaisie {
  IDDECLARATION_RECOLTE: number;
  IDAPPORTEURS: number;
  CODE_APPORTEUR: string;
  NOCVI_EVV: string;
  RAISON_SOCIALE: string;
  /** Code de l'apporteur groupement (IDAPPORTEURS_GROUPEMENT > 0). */
  GROUPEMENT: string;
  CAMPAGNE: number;
  VOLUME: string;
  DEGRE: string;
  VOLUME_LIES: string;
  SURFACE: string;
  ALCOOL_EN_FRANCHISE: string;
  RENDEMENT_KG_HL: string;
  ALCOOL_APPORTE_AILLEURS: string;
  /** Somme SV8_VOLUME.HLPRO de l'apporteur sur la campagne (Req_Somme_SV8). */
  VOLUME_SV8: string;
  /** Somme SV8_VOLUME.ALCLIV de l'apporteur sur la campagne (Req_Somme_SV8). */
  ALCOOL_SV8: string;
  /** Rdt hl/ha : Division(VOLUME, SURFACE). */
  RENDEMENT: string;
  /** Poids estimé : Arrondi(VOLUME × rendement prévisionnel) ; null si le paramètre n'a pas pu être lu. */
  POIDSESTIME: string | null;
}

/** Sommes SV8 d'un apporteur sur une campagne. */
export interface SommeSv8 {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  HLPRO: string;
  ALCLIV: string;
}

const cle = (campagne: number, idApporteur: number): string => `${campagne},${idApporteur}`;

/**
 * Req_Somme_SV8 (requête absente des documents ; déduction d'après son usage : sommes de HLPRO et ALCLIV de
 * SV8_VOLUME par campagne et apporteur, filtrées par la campagne et l'apporteur quand ils sont donnés).
 */
export function sommesSv8(lignes: readonly Sv8Volume[], filtre: FiltreSaisieEnMasse): SommeSv8[] {
  const groupes = new Map<string, { IDAPPORTEURS: number; CAMPAGNE: number; HLPRO: ValeurDecimale[]; ALCLIV: ValeurDecimale[] }>();
  for (const ligne of lignes) {
    const campagne = entier(ligne.CAMPAGNE);
    const idApporteur = entier(ligne.IDAPPORTEURS);
    if (filtre.CAMPAGNE > 0 && campagne !== filtre.CAMPAGNE) continue;
    if (filtre.IDAPPORTEURS !== 0 && idApporteur !== filtre.IDAPPORTEURS) continue;
    const groupe = groupes.get(cle(campagne, idApporteur)) ?? { IDAPPORTEURS: idApporteur, CAMPAGNE: campagne, HLPRO: [], ALCLIV: [] };
    groupe.HLPRO.push(ligne.HLPRO);
    groupe.ALCLIV.push(ligne.ALCLIV);
    groupes.set(cle(campagne, idApporteur), groupe);
  }
  return [...groupes.values()].map((g) => ({ IDAPPORTEURS: g.IDAPPORTEURS, CAMPAGNE: g.CAMPAGNE, HLPRO: somme(g.HLPRO), ALCLIV: somme(g.ALCLIV) }));
}

interface LigneBrute {
  apporteur: Apporteurs;
  declaration: DeclarationRecolte | undefined;
  campagne: number;
}

const decimal = (valeur: ValeurDecimale): string => versTexte(versEchelle(valeur));

/** Lignes de la requête d'origine (jointure, filtre, tri). */
function lignesDeLaRequete(apporteurs: readonly Apporteurs[], declarations: readonly DeclarationRecolte[], filtre: FiltreSaisieEnMasse): LigneBrute[] {
  const retenus = apporteurs.filter((a) => (filtre.IDAPPORTEURS === 0 ? !a.EST_INACTIF : entier(a.IDAPPORTEURS) === filtre.IDAPPORTEURS));
  const lignes: LigneBrute[] = [];
  for (const apporteur of retenus) {
    const siennes = declarations.filter(
      (d) => memeIdentifiant(d.IDAPPORTEURS, apporteur.IDAPPORTEURS) && (filtre.CAMPAGNE <= 0 || entier(d.CAMPAGNE) === filtre.CAMPAGNE),
    );
    // SI Campagne d'affectation des parts sociales > 0 ET IDDECLARATION_RECOLTE = 0 ALORS nCampagne = Campagne d'affectation des parts sociales SINON la campagne lue (0 si aucune).
    if (siennes.length === 0) lignes.push({ apporteur, declaration: undefined, campagne: Math.max(filtre.CAMPAGNE, 0) });
    for (const declaration of siennes) lignes.push({ apporteur, declaration, campagne: entier(declaration.CAMPAGNE) });
  }
  return [...lignes].sort((a, b) => comparer(a.apporteur.RAISON_SOCIALE, b.apporteur.RAISON_SOCIALE) || b.campagne - a.campagne);
}

/**
 * SI nIDAPPORTEURS <> 0 ET Campagne d'affectation des parts sociales <= 0 : « on cherche si l'apporteur a du sv8 sans declaration » — une ligne vide
 * par campagne de Req_Somme_SV8 sans déclaration, puis TableauTrie(tTabLigne, "-nCAMPAGNE").
 */
function avecSv8SansDeclaration(lignes: LigneBrute[], apporteurs: readonly Apporteurs[], sommes: readonly SommeSv8[], filtre: FiltreSaisieEnMasse): LigneBrute[] {
  if (filtre.IDAPPORTEURS === 0 || filtre.CAMPAGNE > 0) return lignes;
  const completees = [...lignes];
  for (const s of sommes) {
    const dejaLa = completees.some((l) => entier(l.apporteur.IDAPPORTEURS) === s.IDAPPORTEURS && l.campagne === s.CAMPAGNE);
    const apporteur = apporteurs.find((a) => entier(a.IDAPPORTEURS) === s.IDAPPORTEURS);
    if (!dejaLa && apporteur) completees.push({ apporteur, declaration: undefined, campagne: s.CAMPAGNE });
  }
  return [...completees].sort((a, b) => b.campagne - a.campagne);
}

function codeGroupement(apporteur: Apporteurs, apporteurs: readonly Apporteurs[]): string {
  if (entier(apporteur.IDAPPORTEURS_GROUPEMENT) <= 0) return '';
  return apporteurs.find((a) => memeIdentifiant(a.IDAPPORTEURS, apporteur.IDAPPORTEURS_GROUPEMENT))?.CODE_APPORTEUR ?? '';
}

/** Lignes de la grille des déclarations (AFFICHE_DR) ; `rendementPrevisionnel` : paramètre SV8_Rendement_prévisionnel, s'il a pu être lu. */
export function lignesDeclarationsSaisie(
  apporteurs: readonly Apporteurs[],
  declarations: readonly DeclarationRecolte[],
  sv8: readonly Sv8Volume[],
  filtre: FiltreSaisieEnMasse,
  rendementPrevisionnel: number | undefined,
): LigneDeclarationSaisie[] {
  const sommes = sommesSv8(sv8, filtre);
  const brutes = avecSv8SansDeclaration(lignesDeLaRequete(apporteurs, declarations, filtre), apporteurs, sommes, filtre);
  return brutes.map(({ apporteur, declaration, campagne }) => {
    const idApporteur = entier(apporteur.IDAPPORTEURS);
    const cumul = sommes.find((s) => s.IDAPPORTEURS === idApporteur && s.CAMPAGNE === campagne);
    return {
      IDDECLARATION_RECOLTE: entier(declaration?.IDDECLARATION_RECOLTE),
      IDAPPORTEURS: idApporteur,
      CODE_APPORTEUR: apporteur.CODE_APPORTEUR ?? '',
      NOCVI_EVV: apporteur.NOCVI_EVV ?? '',
      RAISON_SOCIALE: apporteur.RAISON_SOCIALE ?? '',
      GROUPEMENT: codeGroupement(apporteur, apporteurs),
      CAMPAGNE: campagne,
      VOLUME: decimal(declaration?.VOLUME),
      DEGRE: decimal(declaration?.DEGRE),
      VOLUME_LIES: decimal(declaration?.VOLUME_LIES),
      SURFACE: decimal(declaration?.SURFACE),
      ALCOOL_EN_FRANCHISE: decimal(declaration?.ALCOOL_EN_FRANCHISE),
      RENDEMENT_KG_HL: decimal(declaration?.RENDEMENT_KG_HL),
      ALCOOL_APPORTE_AILLEURS: decimal(declaration?.ALCOOL_APPORTE_AILLEURS),
      VOLUME_SV8: decimal(cumul?.HLPRO),
      ALCOOL_SV8: decimal(cumul?.ALCLIV),
      RENDEMENT: rendementHlHa(declaration?.VOLUME, declaration?.SURFACE),
      POIDSESTIME: rendementPrevisionnel === undefined ? null : poidsEstime(declaration?.VOLUME, rendementPrevisionnel),
    };
  });
}
